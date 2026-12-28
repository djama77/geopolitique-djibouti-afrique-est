"use strict";

const { createHash } = require("node:crypto");

const ENTITY_ALIASES = [
  { id: "DJ", name: "Djibouti", type: "country", aliases: ["djibouti", "djiboutien", "jabuuti", "جيبوتي"] },
  { id: "ET", name: "Éthiopie", type: "country", aliases: ["ethiopia", "ethiopie", "éthiopie", "ethiopian", "إثيوبيا", "ኢትዮጵያ", "itoobiya"] },
  { id: "SO", name: "Somalie", type: "country", aliases: ["somalia", "somalie", "somali", "الصومال", "ሶማሊያ", "soomaaliya"] },
  { id: "ER", name: "Érythrée", type: "country", aliases: ["eritrea", "erythree", "érythrée", "إريتريا", "ኤርትራ", "ereteriya"] },
  { id: "KE", name: "Kenya", type: "country", aliases: ["kenya", "kenyan", "kenyatta"] },
  { id: "SD", name: "Soudan", type: "country", aliases: ["sudan", "soudan", "السودان", "ሱዳን"] },
  { id: "SS", name: "Soudan du Sud", type: "country", aliases: ["south sudan", "soudan du sud", "جنوب السودان"] },
  { id: "IGAD", name: "IGAD", type: "organization", aliases: ["igad", "intergovernmental authority on development", "autorité intergouvernementale pour le développement"] },
  { id: "AU", name: "Union africaine", type: "organization", aliases: ["african union", "union africaine", "ua", "au"] },
  { id: "UN", name: "Organisation des Nations unies", type: "organization", aliases: ["united nations", "nations unies", "onu", "un"] },
  { id: "RED_SEA", name: "Mer Rouge", type: "geographic_area", aliases: ["red sea", "mer rouge", "البحر الأحمر", "bahari nyekundu"] },
  { id: "GULF_ADEN", name: "Golfe d’Aden", type: "geographic_area", aliases: ["gulf of aden", "golfe d aden", "golfe d’aden", "خليج عدن"] },
  { id: "BAB_EL_MANDEB", name: "Détroit de Bab el-Mandeb", type: "geographic_area", aliases: ["bab el mandeb", "bab-el-mandeb", "باب المندب"] },
  { id: "PORT_DJIBOUTI", name: "Port de Djibouti", type: "infrastructure", aliases: ["port of djibouti", "port de djibouti", "djibouti ports", "ports de djibouti"] },
  { id: "ADDIS_ABABA", name: "Addis-Abeba", type: "location", aliases: ["addis ababa", "addis-abeba", "addis abeba", "أديس أبابا", "አዲስ አበባ"] },
  { id: "MOGADISHU", name: "Mogadiscio", type: "location", aliases: ["mogadishu", "mogadiscio", "مقديشو", "ሞቃዲሾ"] },
  { id: "ASMARA", name: "Asmara", type: "location", aliases: ["asmara", "أسمرة", "አስመራ"] },
  { id: "BERBERA", name: "Berbera", type: "location", aliases: ["berbera", "بربرة"] }
];

function normalizeText(value = "") {
  return String(value).normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim().replace(/\s+/g, " ");
}

function canonicalUrl(value) {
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

function extractEntities(publication = {}) {
  const text = " " + normalizeText([publication.title, publication.summary, publication.description].filter(Boolean).join(" ")) + " ";
  const found = [];
  for (const entity of ENTITY_ALIASES) {
    const match = entity.aliases.some(alias => {
      const phrase = normalizeText(alias);
      return phrase && text.includes(" " + phrase + " ");
    });
    if (match) found.push({ id: entity.id, name: entity.name, type: entity.type });
  }
  return found;
}

function tokens(value) {
  return new Set(normalizeText(value).split(" ").filter(token => token.length > 1));
}

function diceSimilarity(left, right) {
  const a = tokens(left);
  const b = tokens(right);
  if (!a.size || !b.size) return 0;
  let common = 0;
  for (const token of a) if (b.has(token)) common++;
  return (2 * common) / (a.size + b.size);
}

function publicationText(item = {}) {
  return [item.title || item.titre, item.summary || item.description].filter(Boolean).join(" ");
}

function contentHash(item = {}) {
  return createHash("sha256").update(normalizeText(publicationText(item))).digest("hex");
}

function timestamp(item = {}) {
  const value = item.published_at || item.date || item.collected_at;
  const parsed = value ? Date.parse(value) : NaN;
  return Number.isFinite(parsed) ? parsed : 0;
}

function deduplicatePublications(input = [], options = {}) {
  const threshold = Number.isFinite(options.nearDuplicateThreshold) ? options.nearDuplicateThreshold : 0.86;
  const windowHours = Number.isFinite(options.windowHours) ? options.windowHours : 72;
  const windowMs = windowHours * 60 * 60 * 1000;
  const publications = [];
  const duplicates = [];
  const crossSourceMatches = [];

  for (const raw of input) {
    const item = { ...raw };
    const url = canonicalUrl(item.url || item.lien);
    const sourceId = String(item.source_id || item.source || item.source_name || "unknown");
    const hash = contentHash(item);
    const date = timestamp(item);
    let duplicate = null;

    for (const existing of publications) {
      const existingUrl = canonicalUrl(existing.url || existing.lien);
      const sameSource = sourceId === String(existing.source_id || existing.source || existing.source_name || "unknown");
      const sameUrl = Boolean(url && existingUrl && url === existingUrl);
      const sameHash = hash === contentHash(existing);
      const withinWindow = !date || !timestamp(existing) || Math.abs(date - timestamp(existing)) <= windowMs;
      const similarity = diceSimilarity(publicationText(item), publicationText(existing));

      if (sameSource && (sameUrl || sameHash || (withinWindow && similarity >= threshold))) {
        duplicate = { kept_id: existing.id || null, source_id: sourceId, duplicate_type: sameUrl ? "same_source_url" : sameHash ? "exact_content" : "near_duplicate", similarity };
        break;
      }
      if (!sameSource && withinWindow && (sameUrl || sameHash || similarity >= threshold)) {
        crossSourceMatches.push({
          left_id: existing.id || null,
          right_id: item.id || null,
          left_source: existing.source_name || existing.source || existing.source_id || "unknown",
          right_source: item.source_name || item.source || item.source_id || "unknown",
          similarity: sameUrl || sameHash ? 1 : Number(similarity.toFixed(3)),
          relation: "cross_source_corroboration_candidate"
        });
      }
    }

    if (duplicate) {
      duplicates.push(duplicate);
      continue;
    }
    item.canonical_url = url || item.canonical_url || null;
    item.content_hash = hash;
    item.entities = extractEntities(item);
    publications.push(item);
  }

  return { publications, duplicates, crossSourceMatches };
}

function clusterEvents(publications = [], options = {}) {
  const threshold = Number.isFinite(options.eventSimilarityThreshold) ? options.eventSimilarityThreshold : 0.66;
  const windowMs = (Number.isFinite(options.windowHours) ? options.windowHours : 72) * 60 * 60 * 1000;
  const parent = publications.map((_, index) => index);
  const find = index => parent[index] === index ? index : (parent[index] = find(parent[index]));
  const unite = (a, b) => { const ra = find(a), rb = find(b); if (ra !== rb) parent[rb] = ra; };

  for (let i = 0; i < publications.length; i++) {
    for (let j = i + 1; j < publications.length; j++) {
      const left = publications[i], right = publications[j];
      const leftDate = timestamp(left), rightDate = timestamp(right);
      if (leftDate && rightDate && Math.abs(leftDate - rightDate) > windowMs) continue;
      const leftEntities = new Set((left.entities || extractEntities(left)).map(entity => entity.id));
      const shared = (right.entities || extractEntities(right)).filter(entity => leftEntities.has(entity.id));
      if (!shared.length) continue;
      const similarity = diceSimilarity(publicationText(left), publicationText(right));
      if (similarity >= threshold) unite(i, j);
    }
  }

  const groups = new Map();
  publications.forEach((item, index) => {
    const root = find(index);
    if (!groups.has(root)) groups.set(root, []);
    groups.get(root).push(item);
  });

  const events = [];
  for (const members of groups.values()) {
    if (members.length < 2) continue;
    const entityMap = new Map();
    for (const item of members) for (const entity of item.entities || extractEntities(item)) entityMap.set(entity.id, entity);
    const ids = members.map(item => item.id || item.canonical_url || item.url).filter(Boolean);
    const identity = [...entityMap.keys()].sort().join("|") + "|" + members.map(item => normalizeText(item.title || item.titre)).sort().join("|");
    events.push({
      id: createHash("sha256").update(identity).digest("hex").slice(0, 20),
      summary: members[0].title || members[0].titre || "Événement régional à qualifier",
      publication_ids: ids,
      source_count: new Set(members.map(item => item.source_id || item.source || item.source_name || "unknown")).size,
      sources: [...new Set(members.map(item => item.source_name || item.source || item.source_id || "unknown"))],
      entities: [...entityMap.values()],
      corroboration_status: new Set(members.map(item => item.source_id || item.source || item.source_name || "unknown")).size > 1 ? "multi_source_candidate" : "single_source",
      qualification: "candidate_requires_human_review"
    });
  }
  return events;
}

function processPublications(input = [], options = {}) {
  const dedup = deduplicatePublications(input, options);
  const events = clusterEvents(dedup.publications, options);
  return { ...dedup, events, stats: {
    received: input.length,
    retained: dedup.publications.length,
    same_source_duplicates: dedup.duplicates.length,
    cross_source_matches: dedup.crossSourceMatches.length,
    event_candidates: events.length
  }};
}

module.exports = {
  ENTITY_ALIASES,
  normalizeText,
  canonicalUrl,
  extractEntities,
  diceSimilarity,
  deduplicatePublications,
  clusterEvents,
  processPublications
};
