# Contrat commun — publication collectée

Ce contrat sert de frontière entre les connecteurs de collecte et le cœur GeoDjibouti AI. Il ne remplace pas le schéma de base existant : une migration ne sera proposée qu'après examen du modèle de données réellement présent.

## Champs canoniques

| Champ | Type logique | Obligatoire | Règle |
|---|---|---:|---|
| `id` | identifiant stable | oui | UUID ou identifiant interne déterministe |
| `source_id` | chaîne | oui | référence au catalogue des sources |
| `source_name` | chaîne | oui | nom éditorial de la source |
| `url` | URL | oui | URL de publication, conservée sans altération |
| `title` | chaîne | oui | titre original |
| `summary` | texte | non | résumé/extrait, jamais présenté comme article complet |
| `published_at` | date ISO-8601 | non | date de publication déclarée par la source |
| `collected_at` | date ISO-8601 | oui | date UTC de collecte |
| `language` | code BCP-47 | non | langue détectée ou déclarée, avec indication d'incertitude |
| `countries` | liste de codes | non | pays explicitement pertinents, pas déduits sans justification |
| `topics` | liste de chaînes | non | thèmes normalisés et traçables |
| `content_type` | enum | oui | `article`, `communique`, `rapport`, `post_public`, `autre` |
| `raw_hash` | SHA-256 | oui | empreinte du contenu collecté disponible |
| `canonical_url` | URL | non | URL canonique si fournie par la source |
| `collection_method` | enum | oui | `rss`, `api`, `html_public`, `import_manuel` |
| `access_status` | enum | oui | `public`, `authorized`, `restricted_not_collected` |

## Exemple JSON

```json
{
  "id": "uuid",
  "source_id": "S04",
  "source_name": "IGAD",
  "url": "https://example.org/publication",
  "title": "Titre original de la publication",
  "summary": "Extrait disponible, si autorisé",
  "published_at": null,
  "collected_at": "2026-12-28T00:00:00Z",
  "language": "en",
  "countries": ["DJ", "ET"],
  "topics": ["diplomatie", "cooperation-regionale"],
  "content_type": "communique",
  "raw_hash": "sha256:...",
  "canonical_url": null,
  "collection_method": "rss",
  "access_status": "public"
}
```

## Règles de qualité

- L'absence de date de publication n'entraîne pas automatiquement la suppression : la publication est conservée avec `published_at=null` et un indicateur de qualité.
- Une langue non reconnue reste `und` ou `unknown`, jamais arbitrairement `en`.
- Les langues à prendre en charge incluent au minimum français, anglais, arabe, somali, amharique et swahili.
- Les dates futures, incohérentes ou anciennes sont signalées et soumises à une règle configurable ; elles ne sont pas supprimées silencieusement.
- Le dédoublonnage rapproche les publications, mais conserve les références de chaque source.
- Un score de fiabilité doit être explicable, documenté et distinct du niveau de corroboration d'un fait.
- Les contenus complets ne sont pas copiés si les conditions de réutilisation ne l'autorisent pas.
