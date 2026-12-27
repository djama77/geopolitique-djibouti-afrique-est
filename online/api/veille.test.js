const test = require("node:test");
const assert = require("node:assert/strict");
const veille = require("./veille");

test("retient un article explicitement consacré à Djibouti", () => {
  const result = veille.scoreArticle({ title: "Djibouti renforce son rôle portuaire", description: "Dans la Corne de l’Afrique." });
  assert.equal(result.djibouti, true);
  assert.ok(result.score >= 12);
});
test("retient un article régional sur l’Éthiopie et la mer Rouge", () => {
  const result = veille.scoreArticle({ title: "Ethiopia and Red Sea access", description: "Regional diplomatic developments." });
  assert.ok(result.score >= 12);
  assert.ok(result.topics.includes("Éthiopie"));
});
test("écarte un article général sur l’Afrique sans lien régional", () => {
  const result = veille.scoreArticle({ title: "Africa launches a new arts festival", description: "A cultural event across several countries." });
  assert.equal(result.score, 0);
});
test("normalise les URL pour éliminer les paramètres de suivi", () => {
  assert.equal(veille.canonicalUrl("https://example.org/news?id=4&utm_source=rss#top"), "https://example.org/news?id=4");
});
test("rejette les URL non HTTP(S)", () => {
  assert.equal(veille.canonicalUrl("javascript:alert(1)"), null);
});
test("extrait le résumé, la date et les thèmes d’un item RSS", () => {
  const item = veille.normalizeItem({ title: "Situation à Djibouti", link: "https://example.org/djibouti", contentSnippet: "Développement régional.", isoDate: "2026-12-27T10:00:00Z" }, "Test");
  assert.equal(item.source, "Test");
  assert.equal(item.date, "2026-12-27T10:00:00Z");
  assert.ok(item.description.includes("Développement régional"));
});
test("déduplique les liens identiques", () => {
  const items = [{ lien: "https://example.org/a", titre: "A" }, { lien: "https://example.org/a", titre: "A bis" }];
  assert.equal(veille.deduplicate(items).length, 1);
});
