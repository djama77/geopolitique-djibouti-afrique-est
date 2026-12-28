"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const sql = fs.readFileSync(path.join(__dirname, "migrations", "001_initial_osint_schema.sql"), "utf8");

test("la migration est transactionnelle et sans opération destructive", () => {
  assert.match(sql, /^BEGIN;/);
  assert.match(sql, /COMMIT;\s*$/);
  assert.doesNotMatch(sql, /\bDROP\s+(TABLE|SCHEMA|DATABASE)\b/i);
});

test("la migration crée les tables du modèle de veille", () => {
  for (const table of [
    "schema_migrations", "sources", "publications", "entities",
    "publication_entities", "events", "event_publications",
    "contradiction_candidates", "analysis_notes"
  ]) {
    assert.match(sql, new RegExp("CREATE TABLE IF NOT EXISTS " + table + "\\b"));
  }
});

test("les contraintes conservent la provenance et bornent les états analytiques", () => {
  assert.match(sql, /REFERENCES sources\(id\)/);
  assert.match(sql, /publications_source_canonical_url_uq/);
  assert.match(sql, /candidate_requires_human_review/);
  assert.match(sql, /requires_human_review/);
  assert.match(sql, /publisher_group/);
});
