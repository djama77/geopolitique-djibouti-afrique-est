"use strict";

// Curated regional candidates derived from the supplied source inventory.
// "enabled" controls collection; candidates remain visible for later validation.
const sources = [
  { id: "bbc-afrique", name: "BBC Afrique", language: "fr", country: "GB", region: ["DJ","ET","SO","ER","KE","SD"], url: "https://feeds.bbci.co.uk/afrique/rss.xml", publisher_group: "bbc", source_class: "international_media", enabled: true, validation: "existing" },
  { id: "onu-info-afrique", name: "ONU Info Afrique", language: "fr", country: "UN", region: ["DJ","ET","SO","ER","KE","SD"], url: "https://news.un.org/feed/subscribe/fr/news/region/africa/feed/rss.xml", publisher_group: "un", source_class: "institutional", enabled: true, validation: "existing" },
  { id: "rfi-afrique", name: "RFI Afrique", language: "fr", country: "FR", region: ["DJ","ET","SO","ER","KE","SD"], url: "https://www.rfi.fr/fr/afrique/rss", publisher_group: "rfi", source_class: "international_media", enabled: true, validation: "candidate" },
  { id: "la-nation-dj", name: "La Nation Djibouti", language: "fr", country: "DJ", region: ["DJ"], url: "https://www.lanation.dj/feed/", publisher_group: "la-nation-dj", source_class: "national_media", enabled: true, validation: "candidate" },
  { id: "addis-standard", name: "Addis Standard", language: "en", country: "ET", region: ["ET","DJ","ER","SO"], url: "https://addisstandard.com/feed/", publisher_group: "addis-standard", source_class: "regional_media", enabled: true, validation: "candidate" },
  { id: "the-reporter-et", name: "The Reporter Ethiopia", language: "en", country: "ET", region: ["ET","DJ","ER","SO"], url: "https://www.thereporterethiopia.com/feed/", publisher_group: "the-reporter-et", source_class: "regional_media", enabled: false, validation: "candidate" },
  { id: "sudan-tribune-en", name: "Sudan Tribune", language: "en", country: "SD", region: ["SD","ER","ET","DJ"], url: "https://sudantribune.com/feed/", publisher_group: "sudan-tribune", source_class: "regional_media", enabled: false, validation: "candidate" },
  { id: "bbc-somali", name: "BBC Somali", language: "so", country: "GB", region: ["SO","ET","DJ"], url: "https://feeds.bbci.co.uk/somali/rss.xml", publisher_group: "bbc", source_class: "international_media", enabled: true, validation: "candidate" },
  { id: "garowe-online", name: "Garowe Online", language: "so", country: "SO", region: ["SO","ET","DJ"], url: "https://www.garoweonline.com/so?format=feed&type=rss", publisher_group: "garowe-online", source_class: "local_media", enabled: false, validation: "candidate" },
  { id: "caasimada", name: "Caasimada", language: "so", country: "SO", region: ["SO","ET","DJ"], url: "https://www.caasimada.net/feed/", publisher_group: "caasimada", source_class: "local_media", enabled: false, validation: "candidate" },
  { id: "goobjoog", name: "Goobjoog", language: "so", country: "SO", region: ["SO","ET","DJ"], url: "https://goobjoog.com/feed/", publisher_group: "goobjoog", source_class: "local_media", enabled: false, validation: "candidate" },
  { id: "voa-somali", name: "VOA Somali", language: "so", country: "US", region: ["SO","ET","DJ"], url: "https://www.voasomali.com/api/z$o_eqym_", publisher_group: "voa", source_class: "international_media", enabled: false, validation: "candidate" },
  { id: "bbc-arabic", name: "BBC Arabic", language: "ar", country: "GB", region: ["SD","ER","DJ","SO","YE"], url: "https://feeds.bbci.co.uk/arabic/rss.xml", publisher_group: "bbc", source_class: "international_media", enabled: true, validation: "candidate" },
  { id: "dabanga-ar", name: "Radio Dabanga", language: "ar", country: "SD", region: ["SD","ER","ET","DJ"], url: "https://www.dabangasudan.org/ar/feed", publisher_group: "radio-dabanga", source_class: "regional_media", enabled: false, validation: "candidate" },
  { id: "sudan-tribune-ar", name: "Sudan Tribune Arabic", language: "ar", country: "SD", region: ["SD","ER","ET","DJ"], url: "https://sudantribune.net/feed/", publisher_group: "sudan-tribune", source_class: "regional_media", enabled: false, validation: "candidate" },
  { id: "radio-tamazuj-ar", name: "Radio Tamazuj Arabic", language: "ar", country: "SS", region: ["SS","SD","ET"], url: "https://radiotamazuj.org/ar/feed", publisher_group: "radio-tamazuj", source_class: "regional_media", enabled: false, validation: "candidate" },
  { id: "bbc-swahili", name: "BBC Swahili", language: "sw", country: "GB", region: ["KE","TZ","SO","ET"], url: "https://feeds.bbci.co.uk/swahili/rss.xml", publisher_group: "bbc", source_class: "international_media", enabled: true, validation: "candidate" },
  { id: "dw-swahili", name: "DW Kiswahili", language: "sw", country: "DE", region: ["KE","TZ","SO","ET"], url: "https://rss.dw.com/xml/rss-sw-news", publisher_group: "dw", source_class: "international_media", enabled: false, validation: "candidate" },
  { id: "taifa-leo", name: "Taifa Leo", language: "sw", country: "KE", region: ["KE","SO","ET"], url: "https://taifaleo.nation.co.ke/feed", publisher_group: "nation-media", source_class: "regional_media", enabled: false, validation: "candidate" },
  { id: "fana-am", name: "Fana Broadcasting", language: "am", country: "ET", region: ["ET","DJ","ER"], url: null, publisher_group: "fana", source_class: "national_media", enabled: false, validation: "feed_url_required" },
  { id: "ethiopian-broadcasting-am", name: "Ethiopian Broadcasting Corporation", language: "am", country: "ET", region: ["ET","DJ","ER"], url: null, publisher_group: "ebc", source_class: "national_media", enabled: false, validation: "feed_url_required" }
];

const SUPPORTED_LANGUAGES = ["fr", "en", "ar", "so", "am", "sw"];
module.exports = { sources, SUPPORTED_LANGUAGES };
