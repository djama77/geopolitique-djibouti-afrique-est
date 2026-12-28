"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { canonicalizeUrl, detectLanguage, normalizePublication, deduplicatePublications } = require("./publication");

test("canonicalizeUrl removes tracking parameters and fragments", () => {
  assert.equal(canonicalizeUrl("https://example.org/a?utm_source=x#top"), "https://example.org/a");
  assert.equal(canonicalizeUrl("javascript:alert(1)"), null);
});

test("language detection keeps ambiguous Latin text unknown", () => {
  assert.equal(detectLanguage("Djibouti and the Horn of Africa"), "und");
  assert.equal(detectLanguage("مرحبا"), "ar");
  assert.equal(detectLanguage("ኢትዮጵያ"), "am");
  assert.equal(detectLanguage("Bonjour", "French"), "fr");
});

test("normalization preserves missing dates without dropping the publication", () => {
  const item = normalizePublication({ title: "Regional meeting", url: "https://example.org/news?utm_medium=rss", source: "IGAD" });
  assert.equal(item.published_at, null);
  assert.equal(item.date_quality, "missing_or_invalid");
  assert.equal(item.language, "und");
  assert.equal(item.source_id, "igad");
});

test("normalization rejects unsafe or missing URLs", () => {
  assert.throws(() => normalizePublication({ title: "No URL" }), /valid HTTP/);
  assert.throws(() => normalizePublication({ title: "Unsafe", url: "javascript:alert(1)" }), /valid HTTP/);
});

test("deduplication keeps all independent source references", () => {
  const a = normalizePublication({ title: "A", url: "https://example.org/story?utm_source=a", source_id: "s1", source_name: "Source 1" });
  const b = normalizePublication({ title: "A reprise", url: "https://example.org/story", source_id: "s2", source_name: "Source 2" });
  const result = deduplicatePublications([a, b]);
  assert.equal(result.length, 1);
  assert.equal(result[0].source_references.length, 2);
});
