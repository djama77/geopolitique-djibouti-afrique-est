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

const analyse = require("./analyse");
async function invoke(handler, request) {
  const response = {
    code: 200, headers: {}, payload: null,
    status(code) { this.code = code; return this; },
    json(value) { this.payload = value; return this; },
    setHeader(name, value) { this.headers[name] = value; }
  };
  await handler(request, response);
  return response;
}
test("l’API d’analyse refuse les méthodes autres que POST", async () => {
  const response = await invoke(analyse, { method: "GET", body: {} });
  assert.equal(response.code, 405);
});
test("l’API d’analyse signale l’absence de clé IA sans exposer de secret", async () => {
  const previous = process.env.OPENAI_API_KEY;
  delete process.env.OPENAI_API_KEY;
  const response = await invoke(analyse, { method: "POST", body: { article: {} } });
  if (previous !== undefined) process.env.OPENAI_API_KEY = previous;
  assert.equal(response.code, 503);
});
test("l’API d’analyse rejette un domaine externe non autorisé", async () => {
  const previous = process.env.OPENAI_API_KEY;
  process.env.OPENAI_API_KEY = "test-key-not-used";
  const response = await invoke(analyse, { method: "POST", body: { article: { title: "Test", url: "https://example.org/article" } } });
  if (previous === undefined) delete process.env.OPENAI_API_KEY; else process.env.OPENAI_API_KEY = previous;
  assert.equal(response.code, 400);
});

const recherche = require("./recherche");
test("convertit correctement une date GDELT", () => {
  assert.equal(recherche.parseDate("20261227T101530Z"), "2026-12-27T10:15:30.000Z");
});
test("rejette une date GDELT invalide", () => {
  assert.equal(recherche.parseDate("date-invalide"), "");
});
test("ne retient pas un résultat GDELT sans lien avec le périmètre", () => {
  assert.equal(recherche.mapArticle({ title: "Global art festival", url: "https://example.org/a" }), null);
});
test("retient un résultat GDELT sur Djibouti", () => {
  const item = recherche.mapArticle({ title: "Djibouti and regional maritime security", url: "https://www.bbc.com/news/example", seendate: "20261227T101530Z", domain: "bbc.com" });
  assert.equal(item.priority, "Djibouti");
  assert.equal(item.source, "bbc.com");
});

test("écarte les sujets généraux sur le Soudan sans lien central avec la Corne", () => {
  const result = veille.scoreArticle({ title: "Sudan war expands in eastern regions", description: "Humanitarian crisis in Khartoum." });
  assert.equal(result.score, 0);
});
test("déduplique aussi les titres strictement identiques provenant de plusieurs flux", () => {
  const items = [{ lien: "https://a.example/news", titre: "Djibouti regional diplomacy" }, { lien: "https://b.example/news", titre: "Djibouti regional diplomacy" }];
  assert.equal(veille.deduplicate(items).length, 1);
});

test("écarte les articles GDELT en langue non retenue", () => {
  const item = recherche.mapArticle({ title: "Somalia political update", url: "https://example.org/a", language: "German" });
  assert.equal(item, null);
});
test("conserve les articles GDELT en somali", () => {
  const item = recherche.mapArticle({ title: "Somalia political update", url: "https://example.org/a", language: "Somali" });
  assert.equal(item.langue, "Somali");
});

test("écarte un résultat sportif mentionnant Djibouti", () => {
  const item = veille.normalizeItem({ title: "Djibouti vs South Sudan: win 2-0 – Africa Cup of Nations", link: "https://example.org/sport" }, "Test");
  assert.equal(item, null);
});
test("ne rejette pas une analyse géopolitique mentionnant un match diplomatique", () => {
  const item = veille.normalizeItem({ title: "Djibouti hosts regional diplomatic talks", link: "https://example.org/politics" }, "Test");
  assert.ok(item);
});

test("extrait le nom du média depuis le titre Google News", () => {
  const result = recherche.extractPublisher("Djibouti signs new regional deal - Reuters");
  assert.equal(result.title, "Djibouti signs new regional deal");
  assert.equal(result.publisher, "Reuters");
});

test("écarte un portrait sportif même si le titre mentionne un enjeu sécuritaire", () => {
  const item = veille.normalizeItem({ title: "La championne somalienne ciblée par Al-Shabab", link: "https://example.org/portrait" }, "Test");
  assert.equal(item, null);
});

test("écarte un contenu touristique sans portée géopolitique", () => {
  const item = veille.normalizeItem({ title: "Above the Clouds: Asmara, Eritrea Sunlit Sky Island", link: "https://example.org/travel" }, "Test");
  assert.equal(item, null);
});

const statusApi = require("./status");
test("l’API de statut expose uniquement un booléen de configuration IA", async () => {
  const previous = process.env.OPENAI_API_KEY;
  delete process.env.OPENAI_API_KEY;
  const response = await invoke(statusApi, { method: "GET" });
  if (previous !== undefined) process.env.OPENAI_API_KEY = previous;
  assert.equal(response.code, 200);
  assert.equal(response.payload.aiConfigured, false);
  assert.equal(response.payload.rssEnabled, true);
});
