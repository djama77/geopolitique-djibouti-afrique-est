# Feuille de route — GeoDjibouti AI

Avancement à mettre à jour à chaque séance. Les durées du cahier des charges sont indicatives, sans obligation de calendrier continu.

## Phase 1 — Cadrage
- [x] Dépôt et cahier des charges
- [x] Proposition de prototype minimal
- [x] Inventaire initial de huit sources
- [x] Registre et documentation prévisionnelle
- [ ] Valider le périmètre et les pays prioritaires
- [ ] Qualifier les sources et leurs modalités d’accès
- [ ] Ajouter des médias et sources de recherche
- [ ] Préparer la maquette du tableau de bord

## Phase 2 — Socle technique
- [ ] Valider l’architecture
- [ ] Définir le modèle de données
- [ ] Initialiser API et interface
- [ ] Documenter l’installation et tester

## Phase 3 — Collecte et recherche
- [ ] Import manuel
- [ ] Collecte RSS autorisée
- [ ] Dédoublonnage et catalogue
- [ ] Recherche et filtres

## Phase 4 — Cartographie et analyse
- [ ] Tableau de bord
- [ ] Carte et fiches événements
- [ ] Fiches pays et dossiers

## Phase 5 — IA et rapports
- [ ] Assistant avec citations
- [ ] Rapports et exports
- [ ] Validation humaine et tests

## Phase 6 — Mobile et validation
- [ ] PWA Android
- [ ] Tests sur téléphone
- [ ] Documentation utilisateur
- [ ] Bilan et décision sur application dédiée

## Prochaine séance
Qualifier les sources S01 à S08, puis choisir le périmètre du premier prototype.

## Extension V3 — À planifier après validation du socle
- [x] Spécifier les modules 17 à 20 et les garde-fous
- [ ] Qualifier les sources et droits de réutilisation
- [ ] Module 17 : recherche à la demande
- [ ] Module 18 : comparaison multi-sources
- [ ] Module 19 : acteurs et relations
- [ ] Module 20 : scénarios et évaluation rétrospective
- [ ] Tester les citations, la validation humaine et l'affichage mobile
Voir [cahier des charges V3](cahier-des-charges-v3.md).

## Séance 003 — Avancement documentaire
- [x] Repérer les pages publiques S04, S05, S06 (qualification partielle).
- [x] Proposer le modèle de données V1.
- [x] Rédiger la maquette fonctionnelle V1.
- [ ] Vérifier les droits et modalités techniques de toutes les sources.
- [ ] Valider les propositions et initialiser le prototype.

## Séance 004 — Prototype local 0.1
- [x] Créer l’interface responsive et les filtres.
- [x] Ajouter le catalogue, l’import manuel et la comparaison locale.
- [ ] Effectuer les tests manuels sur ordinateur et Android.
- [ ] Ajouter une collecte Internet autorisée, puis la cartographie et l’IA.


## Mise à jour — prototype 0.2

- Ajout de `prototype-v02/` : serveur Python local, collecte RSS/Atom à la demande, stockage SQLite, filtres, comparaison manuelle et carte schématique des sources.
- Démarrage : `python prototype-v02/server.py`, puis ouvrir http://127.0.0.1:8080.
- À valider : disponibilité des flux, collecte réelle, persistance, affichage mobile et tests de comparaison.
- Restent à réaliser : qualification des sources, acteurs, analyse IA, géolocalisation des événements, planification, PWA et version Android. Prototype non destiné à une exposition publique.


## Consolidation et point de reprise

La base de reprise est le prototype 0.2 ; le prototype 0.1 est conservé séparément. Voir [Validation et reprise](docs/validation-et-reprise.md) depuis la racine (dans docs, voir validation-et-reprise.md). La fusion fonctionnelle complète et les tests d’exécution restent à réaliser. Prochaine étape : tester la collecte, la persistance et la comparaison, puis unifier les interfaces. Consigner les résultats avant de poursuivre.


## Point de reprise — prototype 0.3

Le dossier `prototype-v03/` reprend la veille RSS, SQLite, les filtres et la comparaison de la 0.2. Il ajoute des fiches manuelles acteurs et scénarios avec références. Démarrage : `python prototype-v03/server.py`, puis http://127.0.0.1:8080. Base distincte de la 0.2 : aucune migration automatique. Tests d'exécution et validation utilisateur à effectuer. Pas encore d'IA automatique ni d'application Android installable. Prochaine tâche : tester la collecte, les fiches et la persistance, puis préparer la migration et l'interface Android.
