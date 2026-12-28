"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const {
  normalizeText, extractEntities, diceSimilarity,
  deduplicatePublications, clusterEvents, processPublications
} = require("./osint-processing");

const pub = (id, source_id, title, url, date = "2026-12-28T00:00:00Z") => ({
  id, source_id, source_name: source_id, title, summary: "",
  url, published_at: date
});

test("normalisation traite les accents et les caractères Unicode", () => {
  assert.equal(normalizeText("Éthiopie — Djibouti"), "ethiopie djibouti");
  assert.ok(normalizeText("إثيوبيا").includes("إثيوبيا"));
});

test("résout les alias régionaux vers des entités canoniques", () => {
  const entities = extractEntities({ title: "Djibouti et ኢትዮጵያ discutent avec l’IGAD sur la mer Rouge" });
  const ids = entities.map(entity => entity.id);
  assert.ok(ids.includes("DJ"));
  assert.ok(ids.includes("ET"));
  assert.ok(ids.includes("IGAD"));
  assert.ok(ids.includes("RED_SEA"));
});

test("le rapprochement textuel est mesurable et borné", () => {
  assert.equal(diceSimilarity("Djibouti Ethiopia regional agreement", "Djibouti Ethiopia regional agreement"), 1);
  assert.ok(diceSimilarity("Djibouti Ethiopia regional agreement", "Djibouti Ethiopia transport cooperation") < 1);
});

test("élimine les doublons exacts d'une même source", () => {
  const a = pub("1", "source-a", "Djibouti and Ethiopia regional agreement", "https://example.org/a");
  const b = pub("2", "source-a", "Djibouti and Ethiopia regional agreement", "https://example.org/b");
  const result = deduplicatePublications([a, b]);
  assert.equal(result.publications.length, 1);
  assert.equal(result.duplicates.length, 1);
});

test("conserve deux sources indépendantes sur le même sujet", () => {
  const a = pub("1", "source-a", "Djibouti and Ethiopia discuss regional transport agreement", "https://a.example/story");
  const b = pub("2", "source-b", "Ethiopia and Djibouti discuss regional transport agreement", "https://b.example/story");
  const result = deduplicatePublications([a, b]);
  assert.equal(result.publications.length, 2);
  assert.equal(result.crossSourceMatches.length, 1);
});

test("ne fusionne pas deux sujets différents partageant seulement un pays", () => {
  const a = pub("1", "source-a", "Djibouti port investment and trade development", "https://a.example/story");
  const b = pub("2", "source-b", "Djibouti school curriculum and education reform", "https://b.example/story");
  const result = clusterEvents([a, b]);
  assert.equal(result.length, 0);
});

test("regroupe les publications proches en événement candidat explicable", () => {
  const a = pub("1", "source-a", "Djibouti and Ethiopia discuss regional transport agreement", "https://a.example/story");
  const b = pub("2", "source-b", "Ethiopia and Djibouti discuss regional transport agreement", "https://b.example/story");
  const events = clusterEvents([a, b]);
  assert.equal(events.length, 1);
  assert.equal(events[0].source_count, 2);
  assert.equal(events[0].corroboration_status, "multi_source_candidate");
  assert.equal(events[0].qualification, "candidate_requires_human_review");
});

test("écarte du rapprochement événementiel les articles hors fenêtre temporelle", () => {
  const a = pub("1", "source-a", "Djibouti and Ethiopia discuss regional transport agreement", "https://a.example/story", "2026-12-20T00:00:00Z");
  const b = pub("2", "source-b", "Ethiopia and Djibouti discuss regional transport agreement", "https://b.example/story", "2026-12-28T00:00:00Z");
  assert.equal(clusterEvents([a, b]).length, 0);
});

test("le pipeline expose les statistiques sans effacer les sources indépendantes", () => {
  const a = pub("1", "source-a", "Djibouti and Ethiopia discuss regional transport agreement", "https://a.example/story");
  const b = pub("2", "source-b", "Ethiopia and Djibouti discuss regional transport agreement", "https://b.example/story");
  const result = processPublications([a, b]);
  assert.equal(result.stats.received, 2);
  assert.equal(result.stats.retained, 2);
  assert.equal(result.stats.cross_source_matches, 1);
  assert.equal(result.stats.event_candidates, 1);
});
