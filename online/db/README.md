# Persistance PostgreSQL — GeoDjibouti AI

## Résultat de l'audit de l'architecture existante

L'application en ligne est une application Node.js/Vercel composée de fonctions API et d'une interface web/PWA. Le sous-projet `online` ne déclare actuellement aucun pilote PostgreSQL, aucune base relationnelle ni couche de dépôt persistante.

L'historique des analyses est enregistré dans `localStorage` sous la clé `geodjibouti-analysis-history`, limité aux vingt dernières analyses sur l'appareil courant. Le service worker met en cache le shell de l'application ; il ne constitue pas un stockage partagé des publications.

**Décision de préparation :** proposer un schéma PostgreSQL standard, sans sélectionner ni provisionner un fournisseur, sans ajouter de secret et sans exécuter de migration à ce stade.

## Modèle proposé

- `sources` : catalogue des éditeurs, langues, groupes éditoriaux et état de validation des flux.
- `publications` : métadonnées et extraits publics, provenance, URL canonique, dates, langue et empreintes.
- `entities` et `publication_entities` : entités régionales canoniques et liens vers les publications.
- `events` et `event_publications` : événements candidats et liens vers les publications sources.
- `contradiction_candidates` : rapprochements opposés à examiner manuellement.
- `analysis_notes` : notes analytiques structurées et références de sources.
- `schema_migrations` : suivi des versions de schéma.

Le schéma ne stocke pas de profil individuel. Il cible les pays, organisations, lieux, zones géographiques et infrastructures publiques pertinentes pour l'analyse régionale.

## Migration préparée

Fichier : `migrations/001_initial_osint_schema.sql`

La migration est transactionnelle et contient des contraintes de validation, des clés étrangères et des index. Elle n'a pas été appliquée à une base réelle. Le test automatisé associé vérifie uniquement la structure textuelle du fichier ; il ne remplace pas un test sur un serveur PostgreSQL.

## Pré-requis avant activation

1. Choisir et provisionner un service PostgreSQL compatible avec les fonctions Vercel.
2. Confirmer les environnements de développement, de préproduction et de production.
3. Définir `DATABASE_URL` comme variable secrète côté serveur uniquement ; utiliser une URL de connexion adaptée au pool de connexions serverless.
4. Définir une stratégie de sauvegarde, restauration, rétention et contrôle d'accès.
5. Installer et verrouiller le pilote PostgreSQL et le runner de migrations après validation de la cible.
6. Appliquer la migration en préproduction, tester les lectures/écritures et vérifier les index.
7. Préparer une migration distincte de l'historique local si son import est souhaité ; aucun contenu `localStorage` n'est importé automatiquement.

## Application future de la migration

Après provisionnement et validation seulement, la migration pourra être exécutée par l'administrateur depuis un environnement sécurisé, avec arrêt sur erreur et sauvegarde préalable :

```bash
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f online/db/migrations/001_initial_osint_schema.sql
```

Ne jamais placer la valeur de `DATABASE_URL` dans le code, le navigateur, les journaux ou Git.

## Statut

- Schéma proposé : oui.
- Migration versionnée dans Git : oui.
- Connexion à une base : non.
- Migration exécutée : non.
- Historique navigateur migré : non.
- Dépôt applicatif PostgreSQL raccordé : non.

Cette séparation évite de faire croire que l'application dispose déjà d'une persistance partagée et protège les données existantes du prototype.
