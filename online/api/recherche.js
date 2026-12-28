const Parser = require("rss-parser");
const { scoreArticle, canonicalUrl, normalizeItem } = require("./veille");
const { processPublications } = require("./lib/osint-processing");
const { enrichEventsWithEvidence } = require("./lib/analysis-evidence");
const parser = new Parser({ timeout: 8000, headers: { "User-Agent": "GeoDjiboutiAI/0.4" } });

const regionQuery = '(Djibouti OR Ethiopia OR Somalia OR Eritrea OR Somaliland OR "Horn of Africa" OR "Red Sea" OR "Gulf of Aden" OR جيبوتي OR إثيوبيا OR الصومال OR إريتريا OR ኢትዮጵያ OR ሶማሊያ OR Jabuuti OR Itoobiya OR Soomaaliya)';
const LANGUAGE_ALIASES = { english: "en", french: "fr", arabic: "ar", somali: "so", amharic: "am", swahili: "sw", kiswahili: "sw" };
function normalizeLanguage(value) {
  const raw = String(value || "").trim().toLowerCase();
  return LANGUAGE_ALIASES[raw] || raw;
}
function parseDate(value) {
  if (!value) return "";
  const match = String(value).match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/);
  return match ? new Date(Date.UTC(+match[1], +match[2]-1, +match[3], +match[4], +match[5], +match[6])).toISOString() : "";
}
function mapArticle(item) {
  const lien = canonicalUrl(item.url);
  const titre = String(item.title || "").trim();
  if (!lien || !titre) return null;
  const language = normalizeLanguage(item.language);
  if (language && !["en", "fr", "so", "ar", "am", "sw"].includes(language)) return null;
  const relevance = scoreArticle({ title: titre, description: "" });
  if (!relevance.score) return null;
  const sourceName = item.domain || "Presse internationale (GDELT)";
  const sourceId = String(sourceName).toLowerCase().replace(/[^a-z0-9.-]+/g, "-");
  const publishedAt = parseDate(item.seendate);
  return {
    id: lien, source_id: sourceId, source_name: sourceName, publisher_group: sourceId,
    source_class: "unknown", url: lien, canonical_url: lien, title: titre, summary: "",
    published_at: publishedAt || null, collected_at: new Date().toISOString(),
    language: language || "und", countries: [], topics: relevance.topics,
    content_type: "article", collection_method: "api", access_status: "public",
    titre, lien, date: publishedAt, description: "", source: sourceName,
    score: relevance.score, priority: relevance.djibouti ? "Djibouti" : "Régional",
    langue: language || "und", source_status: "À vérifier"
  };
}
function extractPublisher(rawTitle) {
  const title = String(rawTitle || "").trim();
  const separators = [" - ", " – ", " — "];
  let position = -1;
  let separator = "";
  for (const candidate of separators) {
    const found = title.lastIndexOf(candidate);
    if (found > position) { position = found; separator = candidate; }
  }
  if (position > 15) {
    const publisher = title.slice(position + separator.length).trim();
    const headline = title.slice(0, position).trim();
    if (publisher && publisher.length <= 70 && headline.length > 15) return { title: headline, publisher };
  }
  return { title, publisher: "Éditeur à vérifier" };
}
async function googleNewsFallback(q) {
  const searchTerms = ["Djibouti", "Ethiopia", "Somalia", '"Horn of Africa"'];
  const collected = [];
  for (const term of searchTerms) {
    const url = new URL("https://news.google.com/rss/search");
    url.searchParams.set("q", `${term} ${q || ""} when:7d`.trim());
    url.searchParams.set("hl", "en-US");
    url.searchParams.set("gl", "US");
    url.searchParams.set("ceid", "US:en");
    try {
      const feed = await parser.parseURL(url.toString());
      for (const item of feed.items || []) {
        const extracted = extractPublisher(item.title);
        const source = item.source && item.source.title ? item.source.title : extracted.publisher;
        const mapped = normalizeItem({ ...item, title: extracted.title }, source, item.language || "en");
        if (mapped) collected.push({ ...mapped, source_status: "À vérifier" });
      }
    } catch (error) {
      console.error("Google News RSS query failed", term, error && error.message);
    }
  }
  const articles = collected;
  articles.sort((a,b) => Number(b.priority === "Djibouti") - Number(a.priority === "Djibouti") || b.score-a.score || (Date.parse(b.date)||0)-(Date.parse(a.date)||0));
  return articles.slice(0, 60);
}
module.exports = async (req, res) => {
  if (req.method !== "GET") return res.status(405).json({ error: "Méthode non autorisée" });
  const q = typeof req.query?.q === "string" ? req.query.q.trim().slice(0, 80) : "";
  if (q && !/^[\p{L}\p{N}\s'’.-]+$/u.test(q)) return res.status(400).json({ error: "La recherche contient des caractères non autorisés." });
  const query = q ? `(${regionQuery}) AND "${q}"` : regionQuery;
  const endpoint = new URL("https://api.gdeltproject.org/api/v2/doc/doc");
  endpoint.searchParams.set("query", query);
  endpoint.searchParams.set("mode", "ArtList");
  endpoint.searchParams.set("format", "json");
  endpoint.searchParams.set("maxrecords", "50");
  endpoint.searchParams.set("sort", "HybridRel");
  endpoint.searchParams.set("timespan", "7d");
  try {
    const response = await fetch(endpoint, { headers: { "User-Agent": "GeoDjiboutiAI/0.4" } });
    if (response.ok) {
      const data = await response.json();
      const processed = processPublications((data.articles || []).map(mapArticle).filter(Boolean));
      const articles = processed.publications;
      const evenements = enrichEventsWithEvidence(processed.events, articles);
      articles.sort((a,b) => Number(b.priority === "Djibouti") - Number(a.priority === "Djibouti") || b.score-a.score || (Date.parse(b.date)||0)-(Date.parse(a.date)||0));
      res.setHeader("Cache-Control", "s-maxage=600, stale-while-revalidate=1800");
      return res.status(200).json({ collecte: new Date().toISOString(), moteur: "GDELT DOC", periode: "7 derniers jours", total: articles.length, articles, evenements, traitement_osint: { ...processed.stats, contradictions_potentielles: evenements.reduce((sum, event) => sum + event.potential_contradictions.length, 0) } });
    }
    console.error("GDELT upstream error", response.status);
  } catch (error) {
    console.error("GDELT request failed", error && error.message);
  }
  try {
    const collected = await googleNewsFallback(q);
    const processed = processPublications(collected);
    const articles = processed.publications;
    const evenements = enrichEventsWithEvidence(processed.events, articles);
    res.setHeader("Cache-Control", "s-maxage=600, stale-while-revalidate=1800");
    return res.status(200).json({ collecte: new Date().toISOString(), moteur: "Google News RSS (secours)", periode: "7 derniers jours", total: articles.length, articles, evenements, traitement_osint: { ...processed.stats, contradictions_potentielles: evenements.reduce((sum, event) => sum + event.potential_contradictions.length, 0) }, note: "Index de presse secondaire ; chaque publication et son indépendance doivent être vérifiées." });
  } catch (error) {
    console.error("Google News fallback failed", error && error.message);
    res.setHeader("Retry-After", "60");
    return res.status(503).json({ error: "La recherche internationale est temporairement indisponible. La veille RSS reste accessible ; réessayez plus tard." });
  }
};
module.exports.parseDate = parseDate;
module.exports.mapArticle = mapArticle;
module.exports.googleNewsFallback = googleNewsFallback;
module.exports.extractPublisher = extractPublisher;
module.exports.normalizeLanguage = normalizeLanguage;
