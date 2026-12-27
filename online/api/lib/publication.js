"use strict";

const { createHash } = require("node:crypto");

function cleanText(value, max = 1200) {
  return String(value ?? "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

function canonicalizeUrl(value) {
  try {
    const url = new URL(String(value));
    if (!["http:", "https:"].includes(url.protocol)) return null;
    url.hash = "";
    for (const key of [...url.searchParams.keys()]) {
      if (/^(utm_.+|fbclid|gclid|mc_cid|mc_eid)$/i.test(key)) url.searchParams.delete(key);
    }
    return url.toString();
  } catch {
    return null;
  }
}

function detectLanguage(text, declared) {
  const value = String(declared || "").trim().toLowerCase();
  const aliases = { french: "fr", english: "en", arabic: "ar", somali: "so", amharic: "am", swahili: "sw" };
  if (value) return aliases[value] || value;
  const sample = String(text || "");
  if (/[\u0600-\u06ff]/u.test(sample)) return "ar";
  if (/[\u1200-\u137f]/u.test(sample)) return "am";
  // Latin-script languages are not guessed from a few words: keep them unknown
  // unless the source explicitly declares a language.
  return "und";
}

function normalizePublication(input = {}) {
  const title = cleanText(input.title || input.titre, 400);
  const url = canonicalizeUrl(input.url || input.lien || input.link);
  if (!title) throw new TypeError("publication.title is required");
  if (!url) throw new TypeError("publication.url must be a valid HTTP(S) URL");

  const sourceName = cleanText(input.source_name || input.source || input.publisher, 160) || "Source non précisée";
  const sourceId = cleanText(input.source_id, 100) || sourceName.toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "source-unknown";
  const summary = cleanText(input.summary || input.description || input.excerpt, 1200);
  const rawDate = input.published_at || input.date || input.isoDate || null;
  const parsedDate = rawDate ? new Date(rawDate) : null;
  const publishedAt = parsedDate && Number.isFinite(parsedDate.getTime()) ? parsedDate.toISOString() : null;
  const collectedAt = input.collected_at && Number.isFinite(new Date(input.collected_at).getTime())
    ? new Date(input.collected_at).toISOString()
    : new Date().toISOString();
  const contentType = ["article", "communique", "rapport", "post_public", "autre"].includes(input.content_type)
    ? input.content_type : "article";
  const collectionMethod = ["rss", "api", "html_public", "import_manuel"].includes(input.collection_method)
    ? input.collection_method : "rss";
  const language = detectLanguage([title, summary].join(" "), input.language || input.langue);
  const hashBasis = [title, summary, url].join("\n");

  return {
    id: cleanText(input.id, 100) || createHash("sha256").update(url).digest("hex").slice(0, 32),
    source_id: sourceId,
    source_name: sourceName,
    url,
    canonical_url: canonicalizeUrl(input.canonical_url) || url,
    title,
    summary: summary || null,
    published_at: publishedAt,
    collected_at: collectedAt,
    language,
    countries: Array.isArray(input.countries) ? [...new Set(input.countries.map(x => String(x).toUpperCase()).filter(x => /^[A-Z]{2}$/.test(x)))] : [],
    topics: Array.isArray(input.topics) ? [...new Set(input.topics.map(x => cleanText(x, 80)).filter(Boolean))] : [],
    content_type: contentType,
    raw_hash: "sha256:" + createHash("sha256").update(hashBasis).digest("hex"),
    collection_method: collectionMethod,
    access_status: input.access_status === "authorized" ? "authorized" : "public",
    date_quality: publishedAt ? "available" : "missing_or_invalid"
  };
}

function deduplicatePublications(publications = []) {
  const byUrl = new Map();
  for (const item of publications) {
    const key = canonicalizeUrl(item.url);
    if (!key) continue;
    const existing = byUrl.get(key);
    if (!existing) {
      byUrl.set(key, { ...item, source_references: [{ source_id: item.source_id, source_name: item.source_name, url: item.url }] });
      continue;
    }
    const refs = existing.source_references || [];
    if (!refs.some(ref => ref.source_id === item.source_id && ref.url === item.url)) {
      refs.push({ source_id: item.source_id, source_name: item.source_name, url: item.url });
    }
    existing.source_references = refs;
    existing.topics = [...new Set([...(existing.topics || []), ...(item.topics || [])])];
    existing.countries = [...new Set([...(existing.countries || []), ...(item.countries || [])])];
  }
  return [...byUrl.values()];
}

module.exports = { canonicalizeUrl, detectLanguage, normalizePublication, deduplicatePublications };
