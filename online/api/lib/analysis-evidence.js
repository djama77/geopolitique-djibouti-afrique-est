"use strict";

const { normalizeText, extractEntities } = require("./osint-processing");

const DENIAL_MARKERS = [
  "denies", "deny", "denied", "rejects", "reject", "rejected", "not signed", "did not",
  "dement", "nie", "nient", "n a pas", "pas de", "ne confirme pas",
  "ينفي", "نفى", "لم يوقع", "لا يوجد اتفاق",
  "ma saxiixin", "ma xaqiijin", "amekanusha", "hakusaini"
];
const ASSERTION_MARKERS = [
  "confirms", "confirm", "confirmed", "announces", "announced", "signed", "signs",
  "agreed", "agreement reached", "diplomatic agreement",
  "confirme", "confirment", "annonce", "annonce la signature", "signe", "signent",
  "accord conclu", "accord signe",
  "أكد", "أعلن", "وقع", "توصل إلى اتفاق",
  "xaqiijiyay", "saxiixay", "imetia saini", "imethibitisha"
];

function markerMatch(text, markers) {
  const value = " " + normalizeText(text) + " ";
  return markers.some(marker => {
    const phrase = normalizeText(marker);
    return phrase && value.includes(" " + phrase + " ");
  });
}

function polarity(text) {
  if (markerMatch(text, DENIAL_MARKERS)) return "denial";
  if (markerMatch(text, ASSERTION_MARKERS)) return "assertion";
  return "unknown";
}

function claimCore(text) {
  let value = normalizeText(text);
  for (const marker of [...DENIAL_MARKERS, ...ASSERTION_MARKERS]) {
    const phrase = normalizeText(marker);
    if (phrase) value = value.split(phrase).join(" ");
  }
  return value.replace(/\s+/g, " ").trim();
}

function tokenDice(left, right) {
  const a = new Set(claimCore(left).split(" ").filter(token => token.length > 2));
  const b = new Set(claimCore(right).split(" ").filter(token => token.length > 2));
  if (!a.size || !b.size) return 0;
  let common = 0;
  for (const token of a) if (b.has(token)) common++;
  return (2 * common) / (a.size + b.size);
}

function sourceGroup(item = {}) {
  return String(item.publisher_group || item.source_id || item.source_name || item.source || "unknown");
}

function sourceReference(item, index) {
  return {
    id: "S" + (index + 1),
    source: item.source_name || item.source || "Source non précisée",
    publisher_group: sourceGroup(item),
    source_class: item.source_class || "unknown",
    title: item.title || item.titre || "",
    date: item.published_at || item.date || null,
    language: item.language || item.langue || "und",
    url: item.url || item.lien || null,
    excerpt: item.summary || item.description || null
  };
}

function computeCorroboration(publications = []) {
  const groups = new Map();
  for (const item of publications) {
    const key = sourceGroup(item);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  }
  const independentGroups = [...groups.keys()];
  return {
    distinct_publisher_groups: independentGroups.length,
    publisher_groups: independentGroups,
    source_count: publications.length,
    status: independentGroups.length > 1 ? "multiple_editorial_groups_unverified" :
      independentGroups.length === 1 ? "single_editorial_group" : "no_source",
    confirmation: "not_established_by_source_count",
    explanation: independentGroups.length > 1
      ? "Plusieurs groupes éditoriaux sont représentés ; leur indépendance et la convergence des faits doivent être vérifiées."
      : independentGroups.length === 1
        ? "Les publications proviennent d'un seul groupe éditorial ; elles ne constituent pas plusieurs confirmations indépendantes."
        : "Aucune source exploitable n'est associée à cet événement."
  };
}

function detectPotentialContradictions(publications = [], options = {}) {
  const threshold = Number.isFinite(options.contradictionSimilarityThreshold) ? options.contradictionSimilarityThreshold : 0.55;
  const results = [];
  for (let i = 0; i < publications.length; i++) {
    for (let j = i + 1; j < publications.length; j++) {
      const left = publications[i], right = publications[j];
      const leftText = [left.title || left.titre, left.summary || left.description].filter(Boolean).join(" ");
      const rightText = [right.title || right.titre, right.summary || right.description].filter(Boolean).join(" ");
      const leftPolarity = polarity(leftText);
      const rightPolarity = polarity(rightText);
      if (!((leftPolarity === "assertion" && rightPolarity === "denial") ||
            (leftPolarity === "denial" && rightPolarity === "assertion"))) continue;

      const leftEntities = new Set((left.entities || extractEntities(left)).map(entity => entity.id));
      const sharedEntities = (right.entities || extractEntities(right)).filter(entity => leftEntities.has(entity.id));
      if (!sharedEntities.length) continue;

      const similarity = tokenDice(leftText, rightText);
      if (similarity < threshold) continue;
      results.push({
        type: "potential_contradiction",
        status: "requires_human_review",
        left: { source: left.source_name || left.source || left.source_id || "unknown", title: left.title || left.titre || "", url: left.url || left.lien || null, polarity: leftPolarity },
        right: { source: right.source_name || right.source || right.source_id || "unknown", title: right.title || right.titre || "", url: right.url || right.lien || null, polarity: rightPolarity },
        shared_entities: sharedEntities.map(entity => entity.name),
        text_similarity: Number(similarity.toFixed(3)),
        explanation: "Des formulations d'affirmation et de démenti semblent porter sur un sujet proche ; le contexte complet doit être lu avant de conclure."
      });
    }
  }
  return results;
}

function buildSourcedAnalyticalNote(event, publications = []) {
  const sources = publications.map(sourceReference);
  const corroboration = computeCorroboration(publications);
  const contradictions = detectPotentialContradictions(publications);
  const observations = publications.map((item, index) => ({
    source_ref: "S" + (index + 1),
    type: "publication_reported",
    title: item.title || item.titre || "",
    excerpt: item.summary || item.description || null,
    date: item.published_at || item.date || null
  }));
  return {
    event_id: event.id || null,
    title: event.summary || "Événement régional à qualifier",
    status: "preliminary",
    executive_summary: publications.length
      ? publications.length + " publication(s) associée(s), issues de " + corroboration.distinct_publisher_groups + " groupe(s) éditorial(aux). La confirmation factuelle n'est pas établie."
      : "Aucune publication exploitable.",
    observations,
    corroboration,
    potential_contradictions: contradictions,
    sources,
    limitations: [
      "Les éléments disponibles peuvent se limiter aux titres et extraits RSS ; ils ne prouvent pas que les articles complets ont été consultés.",
      "Des médias différents peuvent reprendre une même dépêche ou dépendre d'une même source primaire.",
      "Un rapprochement algorithmique et un nombre de sources ne constituent pas une preuve.",
      "Toute contradiction détectée est un signal à examiner, pas une conclusion automatique."
    ],
    requires_human_review: true
  };
}

function enrichEventsWithEvidence(events = [], publications = []) {
  const byId = new Map();
  for (const item of publications) {
    for (const key of [item.id, item.canonical_url, item.url, item.lien]) if (key) byId.set(String(key), item);
  }
  return events.map(event => {
    const related = (event.publication_ids || []).map(id => byId.get(String(id))).filter(Boolean);
    return {
      ...event,
      corroboration: computeCorroboration(related),
      potential_contradictions: detectPotentialContradictions(related),
      analytical_note: buildSourcedAnalyticalNote(event, related)
    };
  });
}

module.exports = {
  polarity,
  claimCore,
  computeCorroboration,
  detectPotentialContradictions,
  buildSourcedAnalyticalNote,
  enrichEventsWithEvidence
};
