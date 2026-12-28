"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const handler = require("./analyse");

async function invoke(request) {
  const response = {
    code: 200, headers: {}, payload: null,
    status(code) { this.code = code; return this; },
    json(value) { this.payload = value; return this; },
    setHeader(name, value) { this.headers[name] = value; }
  };
  await handler(request, response);
  return response;
}

test("l'analyse retourne des références stables et filtre les domaines associés non autorisés", async () => {
  const previousKey = process.env.OPENAI_API_KEY;
  const previousFetch = global.fetch;
  let prompt = "";
  process.env.OPENAI_API_KEY = "test-key-not-used";
  global.fetch = async (_url, options) => {
    prompt = JSON.parse(options.body).input;
    return { ok: true, json: async () => ({ output: [{ content: [{ type: "output_text", text: "<h3>Résumé</h3><p>Fait rapporté [S1].</p>" }] }] }) };
  };
  try {
    const response = await invoke({
      method: "POST",
      body: { article: {
        title: "Djibouti regional relations",
        url: "https://feeds.bbci.co.uk/news/example",
        source: "BBC",
        date: "2026-12-28",
        related_articles: [
          { title: "Regional context", source: "RFI", url: "https://www.rfi.fr/fr/afrique/example", description: "Extrait public." },
          { title: "Untrusted host", source: "Other", url: "https://example.org/article", description: "Ne doit pas être transmis." }
        ],
        corroboration: { distinct_publisher_groups: 2, source_count: 2, status: "multiple_editorial_groups_unverified" },
        potential_contradictions: [{ left: { title: "Claim A", source: "Media A" }, right: { title: "Claim B", source: "Media B" } }]
      }}
    });
    assert.equal(response.code, 200);
    assert.equal(response.payload.source_references.length, 2);
    assert.equal(response.payload.source_references[0].id, "S1");
    assert.equal(response.payload.source_references[1].id, "S2");
    assert.ok(prompt.includes("[S1]"));
    assert.ok(prompt.includes("[S2]"));
    assert.ok(!prompt.includes("example.org"));
    assert.equal(response.payload.corroboration.distinct_publisher_groups, 2);
    assert.equal(response.payload.potential_contradictions[0].status, "candidate_requires_human_review");
  } finally {
    global.fetch = previousFetch;
    if (previousKey === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = previousKey;
  }
});
