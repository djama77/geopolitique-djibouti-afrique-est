"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const {
  computeCorroboration, detectPotentialContradictions,
  buildSourcedAnalyticalNote, enrichEventsWithEvidence
} = require("./analysis-evidence");

const make = (id, source, group, title, url) => ({
  id, source_id: source, source_name: source, publisher_group: group,
  title, summary: "", url, published_at: "2026-12-28T00:00:00Z"
});

test("les éditions linguistiques d'un même éditeur ne comptent pas comme groupes indépendants", () => {
  const items = [
    make("1", "BBC Afrique", "bbc", "Djibouti regional relations", "https://a.example/1"),
    make("2", "BBC Somali", "bbc", "Xiriirka gobolka Jabuuti", "https://b.example/2")
  ];
  const result = computeCorroboration(items);
  assert.equal(result.distinct_publisher_groups, 1);
  assert.equal(result.status, "single_editorial_group");
  assert.equal(result.confirmation, "not_established_by_source_count");
});

test("plusieurs éditeurs sont présentés comme candidats, jamais comme confirmation automatique", () => {
  const items = [
    make("1", "Media A", "publisher-a", "Djibouti regional relations", "https://a.example/1"),
    make("2", "Media B", "publisher-b", "Djibouti regional relations", "https://b.example/2")
  ];
  const result = computeCorroboration(items);
  assert.equal(result.distinct_publisher_groups, 2);
  assert.equal(result.status, "multiple_editorial_groups_unverified");
});

test("détecte une contradiction potentielle entre affirmation et démenti sur le même sujet", () => {
  const items = [
    make("1", "Media A", "publisher-a", "Djibouti and Ethiopia confirm regional transport agreement", "https://a.example/1"),
    make("2", "Media B", "publisher-b", "Djibouti and Ethiopia deny regional transport agreement", "https://b.example/2")
  ];
  const result = detectPotentialContradictions(items);
  assert.equal(result.length, 1);
  assert.equal(result[0].type, "potential_contradiction");
  assert.equal(result[0].status, "requires_human_review");
  assert.ok(result[0].shared_entities.includes("Djibouti"));
});

test("ne signale pas de contradiction sans formulations explicites opposées", () => {
  const items = [
    make("1", "Media A", "publisher-a", "Djibouti and Ethiopia discuss regional transport agreement", "https://a.example/1"),
    make("2", "Media B", "publisher-b", "Djibouti and Ethiopia discuss regional transport agreement", "https://b.example/2")
  ];
  assert.equal(detectPotentialContradictions(items).length, 0);
});

test("la note analytique attribue des références stables aux sources", () => {
  const items = [
    make("1", "Media A", "publisher-a", "Djibouti and Ethiopia discuss regional transport agreement", "https://a.example/1"),
    make("2", "Media B", "publisher-b", "Djibouti and Ethiopia discuss regional transport agreement", "https://b.example/2")
  ];
  const note = buildSourcedAnalyticalNote({ id: "event-1", summary: "Regional transport talks" }, items);
  assert.equal(note.sources[0].id, "S1");
  assert.equal(note.sources[1].id, "S2");
  assert.equal(note.sources[0].url, "https://a.example/1");
  assert.equal(note.requires_human_review, true);
  assert.ok(note.limitations.length >= 3);
});

test("enrichit les événements avec corroboration, contradictions et note sourcée", () => {
  const items = [
    make("1", "Media A", "publisher-a", "Djibouti and Ethiopia discuss regional transport agreement", "https://a.example/1"),
    make("2", "Media B", "Djibouti and Ethiopia discuss regional transport agreement", "https://b.example/2")
  ];
  const events = [{ id: "event-1", summary: "Regional transport talks", publication_ids: ["1", "2"] }];
  const enriched = enrichEventsWithEvidence(events, items);
  assert.equal(enriched[0].corroboration.distinct_publisher_groups, 2);
  assert.equal(enriched[0].analytical_note.sources.length, 2);
  assert.equal(enriched[0].potential_contradictions.length, 0);
});
