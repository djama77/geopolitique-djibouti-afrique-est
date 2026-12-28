const Parser = require("rss-parser");
const { normalizePublication } = require("./lib/publication");
const { sources, SUPPORTED_LANGUAGES } = require("./lib/regional-sources");
const { processPublications } = require("./lib/osint-processing");
const { enrichEventsWithEvidence } = require("./lib/analysis-evidence");
const parser = new Parser({ timeout: 8000, headers: { "User-Agent": "GeoDjiboutiAI/0.3 (+regional news monitoring)" } });

const feeds = sources.filter(source => source.enabled && source.url).map(source => ({
  ...source, nom: source.name, type: source.country === "UN" ? "institutionnel" : "media"
}));

// Mots-clés de périmètre : l'Afrique en général ne suffit pas à rendre un article pertinent.
const topics = [
  { name: "Djibouti", weight: 12, core: true, terms: ["djibouti", "djiboutien", "djiboutienne", "port de djibouti", "جيبوتي", "jabuuti"] },
  { name: "Éthiopie", weight: 7, core: true, terms: ["ethiopia", "ethiopian", "ethiopie", "éthiopien", "addis abeba", "addis-abeba", "abiy ahmed", "إثيوبيا", "ኢትዮጵያ", "itoobiya"] },
  { name: "Somalie", weight: 7, core: true, terms: ["somalia", "somali", "somalie", "somaliland", "mogadiscio", "mogadishu", "puntland", "berbera", "hargeisa", "الصومال", "ሶማሊያ", "soomaaliya"] },
  { name: "Érythrée", weight: 7, core: true, terms: ["eritrea", "erythree", "érythrée", "asmara", "إريتريا", "ኤርትራ", "ereteriya"] },
  { name: "Corne de l’Afrique", weight: 5, core: true, terms: ["horn of africa", "corne de l'afrique", "corne de l’afrique", "القرن الأفريقي", "geeska afrika"] },
  { name: "Mer Rouge et golfe d’Aden", weight: 5, core: true, terms: ["red sea", "mer rouge", "gulf of aden", "golfe d'aden", "golfe d’aden", "bab el-mandeb", "bab-el-mandeb", "البحر الأحمر", "bahari nyekundu"] },
  { name: "Afrique de l’Est", weight: 3, core: true, terms: ["east africa", "afrique de l'est", "afrique de l’est"] },
  { name: "IGAD", weight: 4, core: false, terms: ["igad"] },
  { name: "Kenya et Soudan", weight: 2, core: false, terms: ["kenya", "nairobi", "sudan", "soudan", "khartoum"] }
];

function normalize(value = "") {
  return String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
function isNonGeopolitical(article) {
  const title = normalize(article.title || "");
  const words = title.split(/[^a-z0-9]+/).filter(Boolean);
  const exclusions = ["football", "soccer", "afcon", "africa cup", "basketball", "cricket", "tennis", "rugby", "volleyball", "sports", "sport", "match", "league", "championship", "championnat", "champion", "championne", "boxe", "boxeuse", "boxeur", "boxing", "athlete", "sportswoman", "sportsman", "music", "concert", "festival", "film", "cinema", "fashion", "travel", "tourism", "tourist", "hotel", "holiday", "vacation", "sunlit", "sky island", "recette", "recipe"];
  return exclusions.some(term => {
    const phrase = term.split(" ");
    return words.some((word, index) => phrase.every((part, offset) => words[index + offset] === part));
  });
}
function scoreArticle(article) {
  const text = normalize([article.title, article.description].filter(Boolean).join(" "));
  const matched = topics.filter(topic => topic.terms.some(term => text.includes(normalize(term))));
  const coreMatched = matched.some(topic => topic.core);
  if (!coreMatched) return { score: 0, topics: [], djibouti: false };
  return { score: matched.reduce((sum, topic) => sum + topic.weight, 0), topics: matched.map(topic => topic.name), djibouti: matched.some(topic => topic.name === "Djibouti") };
}
function canonicalUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    url.hash = "";
    ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "fbclid", "gclid"].forEach(key => url.searchParams.delete(key));
    return url.toString();
  } catch { return null; }
}
function normalizeItem(item, source, declaredLanguage = "und", sourceId = null, country = null, publisherGroup = null, sourceClass = "unknown") {
  const lien = canonicalUrl(item.link || item.guid);
  if (!lien) return null;
  const titre = String(item.title || "").trim();
  if (!titre || isNonGeopolitical({ title: titre })) return null;
  const description = String(item.contentSnippet || item.summary || item.content || item.description || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 900);
  const date = item.isoDate || item.pubDate || item.updated || item["dc:date"] || "";
  const relevance = scoreArticle({ title: titre, description });
  if (!relevance.score) return null;
  const publication = normalizePublication({
    title: titre,
    url: lien,
    summary: description,
    source_name: source,
    source_id: sourceId || undefined,
    language: item.language || item.lang || declaredLanguage,
    countries: country && /^[A-Z]{2}$/.test(country) ? [country] : [],
    published_at: date,
    topics: relevance.topics,
    collection_method: "rss",
    content_type: "article",
    access_status: "public"
  });
  // Keep legacy fields for the current interface while exposing the shared schema.
  return { ...publication, publisher_group: publisherGroup || sourceId || source, source_class: sourceClass, langue: publication.language, titre, lien, date, description, source, topics: relevance.topics, score: relevance.score, priority: relevance.djibouti ? "Djibouti" : "Régional" };
}
function deduplicate(items) {
  const seen = new Set();
  return items.filter(item => {
    const key = item.lien || normalize(item.titre);
    const titleKey = normalize(item.titre).replace(/[^a-z0-9]+/g, " ").trim();
    if (seen.has(key) || (titleKey && seen.has("title:" + titleKey))) return false;
    seen.add(key);
    if (titleKey) seen.add("title:" + titleKey);
    return true;
  });
}
async function collectFeed(feed) {
  try {
    const parsed = await parser.parseURL(feed.url);
    const articles = (parsed.items || []).slice(0, 60).map(item => normalizeItem(item, feed.nom, feed.language, feed.id, feed.country, feed.publisher_group, feed.source_class)).filter(Boolean);
    return { source: feed.nom, source_id: feed.id, language: feed.language, country: feed.country, validation: feed.validation, type: feed.type, total_lus: (parsed.items || []).length, articles };
  } catch {
    return { source: feed.nom, source_id: feed.id, language: feed.language, country: feed.country, validation: feed.validation, type: feed.type, erreur: "Flux indisponible", articles: [] };
  }
}
async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Méthode non autorisée" });
  const results = [];
  for (let index = 0; index < feeds.length; index += 8) {
    results.push(...await Promise.all(feeds.slice(index, index + 8).map(collectFeed)));
  }
  const osint = processPublications(results.flatMap(result => result.articles));
  const all = osint.publications;
  const enrichedEvents = enrichEventsWithEvidence(osint.events, all);
  all.sort((a, b) => Number(b.priority === "Djibouti") - Number(a.priority === "Djibouti") || b.score - a.score || (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0));
  const grouped = results.map(result => ({ ...result, articles: all.filter(article => article.source === result.source) }));
  res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
  return res.status(200).json({ collecte: new Date().toISOString(), total: all.length, perimetre: "Djibouti prioritaire ; Corne de l’Afrique, mer Rouge et Afrique de l’Est en complément", langues_prises_en_charge: SUPPORTED_LANGUAGES, sources_configurees: feeds.length, traitement_osint: { ...osint.stats, contradictions_potentielles: enrichedEvents.reduce((sum, event) => sum + event.potential_contradictions.length, 0) }, evenements: enrichedEvents, rapprochements_inter_sources: osint.crossSourceMatches, results: grouped });
}
module.exports = handler;
module.exports.normalize = normalize;
module.exports.isNonGeopolitical = isNonGeopolitical;
module.exports.scoreArticle = scoreArticle;
module.exports.canonicalUrl = canonicalUrl;
module.exports.normalizeItem = normalizeItem;
module.exports.deduplicate = deduplicate;
module.exports.feeds = feeds;
