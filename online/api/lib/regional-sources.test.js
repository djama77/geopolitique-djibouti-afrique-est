"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { sources, SUPPORTED_LANGUAGES } = require("./regional-sources");
const veille = require("../veille");
const recherche = require("../recherche");

test("le catalogue couvre les six langues demandées", () => {
  for (const language of ["fr", "en", "ar", "so", "am", "sw"]) {
    assert.ok(SUPPORTED_LANGUAGES.includes(language), "langue manquante: " + language);
    assert.ok(sources.some(source => source.language === language), "aucune source déclarée pour: " + language);
  }
});

test("les sources activées ont une URL RSS HTTP(S) et un identifiant unique", () => {
  const active = sources.filter(source => source.enabled);
  assert.ok(active.length >= 15);
  assert.equal(new Set(sources.map(source => source.id)).size, sources.length);
  for (const source of active) {
    assert.match(source.url, /^https?:\/\//);
    assert.ok(source.region.length > 0);
  }
});

test("les sources amhariques sans flux confirmé restent désactivées", () => {
  const amharic = sources.filter(source => source.language === "am");
  assert.ok(amharic.length > 0);
  assert.ok(amharic.every(source => source.enabled === false && source.validation === "feed_url_required"));
});

test("la veille reconnaît des mots-clés régionaux en arabe et en amharique", () => {
  assert.ok(veille.scoreArticle({ title: "جيبوتي والبحر الأحمر" }).score > 0);
  assert.ok(veille.scoreArticle({ title: "ኢትዮጵያ እና ጂቡቲ" }).score > 0);
});

test("la veille conserve la langue déclarée par la source RSS", () => {
  const item = veille.normalizeItem({ title: "Warbixin ku saabsan Jabuuti", link: "https://example.org/so", language: "so" }, "Test Somali", "so", "test-so", "SO");
  assert.equal(item.language, "so");
  assert.equal(item.langue, "so");
  assert.deepEqual(item.countries, ["SO"]);
});

test("la recherche normalise les noms de langue en codes", () => {
  assert.equal(recherche.normalizeLanguage("Amharic"), "am");
  assert.equal(recherche.normalizeLanguage("Kiswahili"), "sw");
  assert.equal(recherche.normalizeLanguage("Somali"), "so");
});

test("GDELT accepte les six langues et conserve le code normalisé", () => {
  const languages = ["English", "French", "Arabic", "Somali", "Amharic", "Swahili"];
  for (const language of languages) {
    const item = recherche.mapArticle({
      title: "Djibouti regional relations",
      url: "https://example.org/" + language.toLowerCase(),
      language
    });
    assert.ok(item, "article rejeté pour la langue " + language);
    assert.equal(item.langue, recherche.normalizeLanguage(language));
  }
});
