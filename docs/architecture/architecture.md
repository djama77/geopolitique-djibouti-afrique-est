# Architecture prévisionnelle — GeoDjibouti AI

Version 0.1 — proposition à valider.

## Principes
Prototype léger, utilisable sur ordinateur et Android, avec provenance des informations. Développement progressif sur un ordinateur de 8 Go de RAM.

## Composants
- Interface : React / Next.js, responsive.
- API : Python / FastAPI, documentation OpenAPI.
- Données : PostgreSQL ; pgvector dans une phase ultérieure.
- Carte : Leaflet, fonds de carte avec attribution.
- Collecte : import manuel puis RSS et API publiques autorisées.
- IA : synthèse du corpus avec références ; fonctionnement sans IA possible.
- Mobile : PWA installable en premier, application Android dédiée ensuite.

## Flux
Sources publiques → collecte → normalisation et dédoublonnage → base → recherche et carte → notes sourcées.

## Données initiales
Source, publication, événement, pays, thème, localisation, dossier et rapport. Chaque publication conserve son URL, ses dates et sa provenance.

## Déploiement
Développement local avant hébergement. Prévoir sauvegardes, gestion des accès et suivi des coûts. Aucun secret ni donnée confidentielle dans GitHub.

## Décisions ouvertes
Choix définitif du framework frontend, hébergement, fournisseur IA, modèle de données et budget. Valider avant implémentation.
