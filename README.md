# GeoDjibouti AI — Cahier des charges

**Dépôt :** geopolitique-djibouti-afrique-est  
**Version :** 1.0 — cadrage initial  
**Statut :** à réaliser progressivement, selon les disponibilités.

## 1. Vision et finalité

Créer une plateforme de veille et d’analyse géopolitique de Djibouti et de l’Afrique de l’Est, connectée à Internet, avec une interface web et une application Android. Elle collecte des informations publiques, les organise, les cartographie et aide à produire des analyses sourcées. L’IA assiste l’analyste sans remplacer la vérification humaine.

## 2. Objectifs

- Centraliser les informations publiques provenant de sources identifiées.
- Suivre les événements politiques, diplomatiques, économiques, sociaux et environnementaux.
- Comprendre les relations régionales et internationales de Djibouti.
- Produire des notes de synthèse, des chronologies et des rapports.
- Consulter les informations sur ordinateur et téléphone Android.

## 3. Périmètre géographique et thématique

Priorité à Djibouti, puis aux pays de la Corne de l’Afrique et d’Afrique de l’Est. Suivi des acteurs internationaux lorsque leurs actions concernent la région. Thèmes : diplomatie, gouvernance, commerce, ports et corridors, investissements, énergie, développement, sécurité régionale au niveau analytique, migrations et climat. Les sujets sensibles doivent être traités à partir de sources publiques, avec neutralité et prudence.

## 4. Utilisateurs

Analystes, chercheurs, étudiants et responsables de veille. Prévoir un administrateur pour les sources et la configuration, un analyste pour les dossiers et rapports, et un lecteur pour la consultation. Le premier prototype peut être mono-utilisateur.

## 5. Fonctionnalités

1. **Tableau de bord** : événements récents, tendances, thèmes, pays et alertes.
2. **Collecte** : flux RSS et API publiques autorisées, import manuel, planification configurable et dédoublonnage.
3. **Catalogue des sources** : nom, URL, pays, langue, type, date de consultation et appréciation documentée de la fiabilité.
4. **Carte interactive** : événements géolocalisés, filtres par pays, période et thème ; afficher les incertitudes géographiques.
5. **Fiches pays** : contexte, indicateurs disponibles, événements et sources.
6. **Relations internationales** : acteurs, accords, visites et partenariats documentés.
7. **Analyse économique** : commerce, infrastructures, investissements et indicateurs, avec dates et unités.
8. **Veille investissement** : projets publics, secteurs et acteurs, sans recommandation financière automatique.
9. **Dossiers thématiques** : regrouper articles, notes et événements.
10. **Assistant IA** : questions sur le corpus, synthèses et citations avec liens ; signaler les informations absentes ou contradictoires.
11. **Risques** : fiches qualitatives avec justification, horizon, incertitude et sources.
12. **Alertes** : règles par mot-clé, pays ou thème ; préférences et fréquence réglables.
13. **Chronologie** : événements datés, filtres et liens vers les sources.
14. **Bibliothèque** : documents publics ou autorisés, métadonnées et recherche.
15. **Rapports** : notes et synthèses exportables en Markdown et PDF ; Word en évolution.
16. **Recherche** : recherche plein texte puis recherche sémantique, filtres et résultats sourcés.

## 6. Architecture proposée

- Frontend : React / Next.js, interface responsive et accessible.
- Backend : Python / FastAPI, API documentée.
- Données : PostgreSQL, extension pgvector pour la recherche sémantique.
- Cartographie : Leaflet et fonds de carte autorisés, avec attribution.
- Collecte : tâches planifiées, RSS et API selon leurs conditions d’utilisation.
- IA : modèle local ou service distant configurable ; prévoir un fonctionnement dégradé sans IA.
- Android : PWA installable en premier, puis application Android dédiée ou emballage adapté après validation.
- Déploiement : développement local, puis hébergement web ; sauvegardes et suivi des coûts.

Le poste de 8 Go de RAM impose de privilégier les composants légers et les modèles adaptés. Les traitements lourds pourront être déportés selon budget. Le mode hors ligne ne garantit pas l’accès aux nouvelles informations Internet.

## 7. Données et qualité éditoriale

Conserver titre, URL, éditeur, date de publication, date de collecte, langue, pays, thème, résumé et provenance. Distinguer faits, déclarations et interprétations. Vérifier les dates, éviter les doublons et conserver les références. Respecter droits d’auteur, conditions des sources et données personnelles. Ne pas republier intégralement les articles sans autorisation. Prévoir correction et retrait.

## 8. Exigences non fonctionnelles

Interface simple en français, adaptée au mobile ; prise en compte progressive des langues locales. Temps de réponse cible à définir sur un corpus de référence. Gestion des accès, sauvegardes, journalisation fonctionnelle et gestion des erreurs. Les clés de services ne doivent pas être enregistrées dans le dépôt. Documenter installation, configuration et limites.

## 9. Organisation prévisionnelle

| Phase | Durée indicative | Résultat |
|---|---|---|
| 1. Cadrage | 2 semaines | besoins, sources et maquettes |
| 2. Socle technique | 3 semaines | API, base et interface |
| 3. Collecte et recherche | 3 semaines | ingestion et catalogue |
| 4. Cartographie et analyse | 3 semaines | carte, fiches et dossiers |
| 5. IA et rapports | 3 semaines | assistant sourcé et exports |
| 6. Mobile et validation | 3 semaines | PWA Android, tests et documentation |

Total indicatif : 17 semaines de travail planifié, sans obligation de calendrier continu. Adapter les étapes au temps disponible.

## 10. Livrables

1. Cahier des charges ; 2. inventaire des sources ; 3. périmètre validé ; 4. maquettes ; 5. architecture ; 6. modèle de données ; 7. dépôt structuré ; 8. guide d’installation ; 9. API ; 10. base de données ; 11. collecte RSS ; 12. connecteurs API ; 13. dédoublonnage ; 14. catalogue des sources ; 15. recherche ; 16. tableau de bord ; 17. carte ; 18. fiches pays ; 19. relations ; 20. analyse économique ; 21. dossiers ; 22. chronologie ; 23. alertes ; 24. assistant IA ; 25. rapports ; 26. PWA ; 27. prototype Android ; 28. tests ; 29. guide utilisateur ; 30. bilan et feuille de route.

## 11. Budget et ressources

Estimer avant engagement : hébergement, stockage, domaine, éventuelles API et coûts IA. Privilégier les outils libres et les sources gratuites autorisées. Aucun abonnement payant n’est présumé. Tenir un registre des coûts réels et des décisions.

## 12. Projets de référence

- World Monitor : https://github.com/koala73/worldmonitor
- Asifah Africa : https://github.com/Asifah-Analytics-C-A-V-E/asifah-africa-backend
- ThirdEye : https://github.com/mynameisxox/ThirdEye
- ARGUS : https://github.com/Leander86-sketch/osint-monitor

S’inspirer des fonctionnalités sans copier de code avant vérification des licences et obligations de redistribution. La licence d’Asifah doit notamment être clarifiée.

## 13. Critères de réception

- Une source autorisée est ajoutée et ses informations sont collectées avec provenance.
- Les doublons sont limités et les erreurs de collecte sont visibles.
- Une recherche et une carte permettent de retrouver des événements filtrés.
- Une synthèse IA renvoie aux sources et signale les limites.
- Un rapport est exportable et lisible.
- La PWA fonctionne sur Android et les parcours essentiels sont testés.

## 14. Suivi de réalisation

### État initial
- [x] Création du dépôt GitHub
- [x] Initialisation du cahier des charges
- [ ] Phase 1 : cadrage et inventaire des sources
- [ ] Phase 2 : socle technique
- [ ] Phase 3 : collecte et recherche
- [ ] Phase 4 : cartographie et analyse
- [ ] Phase 5 : IA et rapports
- [ ] Phase 6 : mobile et validation

### Méthode de travail
À chaque séance : choisir une petite tâche, la réaliser, la tester, enregistrer un commit et mettre à jour cette liste. Conserver les décisions et les difficultés dans un journal de projet. Ne pas marquer une tâche terminée sans vérification.

### Prochaine séance
1. Définir le périmètre du prototype minimal.
2. Établir la liste initiale des sources publiques.
3. Préparer l’arborescence du dépôt.
4. Valider les choix techniques avant développement.

## 15. Évolutions et gouvernance

Toute modification importante du périmètre doit être documentée. Les analyses sont des aides à la décision, non des faits établis par l’IA. Les contenus doivent être vérifiés par un humain avant diffusion.


## 16. Phase 1 — Cadrage et inventaire des sources

### 16.1 Prototype minimal (proposition à valider)

Priorité : Djibouti, puis Éthiopie, Somalie, Érythrée, Kenya et Soudan. Extension progressive aux autres pays de la région. Les acteurs internationaux sont suivis lorsqu'ils ont un lien documenté avec la région.

Premier parcours : ajouter une source publique autorisée → collecter ses publications → classer par pays et thème → rechercher → afficher sur une carte si la localisation est vérifiée → produire une note sourcée.

Premier périmètre : tableau de bord, catalogue de sources, collecte RSS ou import manuel, recherche, fiches événements et carte. L'IA avancée, les notifications et l'application Android dédiée viennent ensuite.

### 16.2 Inventaire initial des sources institutionnelles

| ID | Source | Couverture | Usage | Adresse | État |
|---|---|---|---|---|---|
| S01 | Présidence de Djibouti | Djibouti | Institutions, diplomatie | https://www.presidence.dj/ | À qualifier |
| S02 | Journal officiel de Djibouti | Djibouti | Textes et décisions | https://www.journalofficiel.dj/ | À qualifier |
| S03 | INSTAD | Djibouti | Statistiques, économie, population | https://instad.dj/ | À qualifier |
| S04 | IGAD | Afrique de l'Est | Coopération régionale | https://igad.int/ | À qualifier |
| S05 | Union africaine | Afrique | Institutions et coopération | https://au.int/ | À qualifier |
| S06 | Banque mondiale | International | Développement, économie | https://www.worldbank.org/ | À qualifier |
| S07 | Banque africaine de développement | Afrique | Économie et projets | https://www.afdb.org/ | À qualifier |
| S08 | Nations unies | International | Rapports et coopération | https://www.un.org/ | À qualifier |

Ces adresses sont des points de départ. La disponibilité des flux RSS, API, droits de réutilisation et fréquences de mise à jour reste à vérifier pour chaque source avant automatisation.

### 16.3 Fiche de qualification

Pour chaque source : identifiant, nom, URL, institution, pays, langue, thèmes, type de contenu, mode d'accès, conditions de réutilisation, fréquence, date de vérification, niveau de confiance justifié et observations.

Une source institutionnelle n'est pas automatiquement neutre : distinguer ses déclarations des faits corroborés. Ajouter progressivement des médias indépendants et des publications de recherche, en documentant leur provenance.

### 16.4 Tâches de la prochaine séance

- [x] Créer le dépôt et le README.
- [x] Définir un premier périmètre de prototype (proposition).
- [x] Constituer un inventaire institutionnel initial.
- [ ] Valider le périmètre et les pays prioritaires.
- [ ] Vérifier les modalités de collecte de S01 à S08.
- [ ] Ajouter des sources médiatiques et de recherche.
- [ ] Créer l'arborescence du projet.
- [ ] Préparer la première maquette du tableau de bord.

### 16.5 Organisation proposée du dépôt

```text
geopolitique-djibouti-afrique-est/
├── README.md
├── docs/
│   ├── sources/
│   ├── architecture/
│   └── journal/
├── frontend/
├── backend/
├── data/
├── mobile/
└── tests/
```

Arborescence proposée uniquement : les dossiers seront créés progressivement avec leur contenu utile. Ne pas déposer de données personnelles, de secrets ou de contenus protégés sans autorisation.

### 16.6 Journal de séance 001

- Réalisé : initialisation du dépôt et cahier des charges ; proposition de périmètre minimal et inventaire de huit sources.
- À valider : périmètre et ordre de priorité.
- Prochaine action : qualifier les sources et créer les premiers documents de travail.
- Rythme : séances indépendantes selon les disponibilités ; chaque séance se termine par un commit et une mise à jour du suivi.


## 17. Séance 002 — Documentation du projet

Documents créés :
- [Registre des sources](docs/sources/registre-sources.md)
- [Architecture prévisionnelle](docs/architecture/architecture.md)
- [Journal du projet](docs/journal/journal-projet.md)
- [Feuille de route](docs/roadmap.md)

Prochaine tâche : qualifier les sources et définir le modèle de données. Le périmètre et les choix techniques restent à valider. Chaque séance se termine par une mise à jour du journal et de la feuille de route.

## 18. Extension V3 — Intelligence géopolitique

[Lire le cahier des charges V3](docs/cahier-des-charges-v3.md). Les modules 17 à 20 complètent les 16 modules initiaux : veille à la demande, analyse croisée, intelligence géopolitique et prospective. Ils sont spécifiés, non développés. Les sources et scénarios doivent être vérifiés par un analyste.

[Feuille de route](docs/roadmap.md) · [Journal](docs/journal/journal-projet.md)

### 18.1 Contenu de la V3

| Module | Fonction | État |
|---|---|---|
| 17 | Veille d’actualité à la demande : recherche par pays, thème et période | Spécifié |
| 18 | Analyse croisée : comparaison des sources, divergences et preuves | Spécifié |
| 19 | Analyse géopolitique : acteurs, relations et cartographie | Spécifié |
| 20 | Prospective : scénarios, hypothèses et indicateurs | Spécifié |

La V3 conserve les 16 modules initiaux et ajoute les modules 17 à 20. Elle prévoit une interface web responsive et une PWA Android en premier, puis une application Android dédiée. La recherche en direct dépend de fournisseurs autorisés et configurés.

**Garde-fous :** sources datées et traçables, respect des licences, distinction faits/hypothèses, incertitudes explicites et validation humaine avant diffusion.

**Prochaine étape avant développement :** qualifier les sources, valider le modèle de données et le périmètre du prototype, puis réaliser une première maquette du tableau de bord. Aucun des nouveaux modules n’est considéré comme développé.

Détail complet : [Cahier des charges V3](docs/cahier-des-charges-v3.md).

## 19. Séance 003 — Préparation du prototype
- [Qualification initiale des sources](docs/sources/qualification-initiale.md) : trois pages institutionnelles repérées ; droits et flux à vérifier.
- [Modèle de données V1](docs/architecture/modele-donnees-v1.md) : proposition à valider.
- [Maquette fonctionnelle V1](docs/maquettes/tableau-de-bord-v1.md) : spécification ordinateur et Android.

Prochaine étape : valider ces propositions, compléter la qualification des sources, puis initialiser le prototype. Aucun moteur de collecte ni application n’est encore déployé.

## 20. Prototype local 0.1 — séance 004
[Ouvrir le prototype](prototype/index.html) · [Guide de démarrage](prototype/README.md)

Interface responsive avec veille locale, filtres, ajout manuel et comparaison de publications. Données de démonstration fictives, stockage navigateur. Pas encore de collecte Internet, carte, IA ou application Android native. Tests manuels à réaliser.


## Mise à jour — prototype 0.2

- Ajout de `prototype-v02/` : serveur Python local, collecte RSS/Atom à la demande, stockage SQLite, filtres, comparaison manuelle et carte schématique des sources.
- Démarrage : `python prototype-v02/server.py`, puis ouvrir http://127.0.0.1:8080.
- À valider : disponibilité des flux, collecte réelle, persistance, affichage mobile et tests de comparaison.
- Restent à réaliser : qualification des sources, acteurs, analyse IA, géolocalisation des événements, planification, PWA et version Android. Prototype non destiné à une exposition publique.


## Consolidation et point de reprise

La base de reprise est le prototype 0.2 ; le prototype 0.1 est conservé séparément. Voir [Validation et reprise](docs/validation-et-reprise.md) depuis la racine (dans docs, voir validation-et-reprise.md). La fusion fonctionnelle complète et les tests d’exécution restent à réaliser. Prochaine étape : tester la collecte, la persistance et la comparaison, puis unifier les interfaces. Consigner les résultats avant de poursuivre.


## Point de reprise — prototype 0.3

Le dossier `prototype-v03/` reprend la veille RSS, SQLite, les filtres et la comparaison de la 0.2. Il ajoute des fiches manuelles acteurs et scénarios avec références. Démarrage : `python prototype-v03/server.py`, puis http://127.0.0.1:8080. Base distincte de la 0.2 : aucune migration automatique. Tests d'exécution et validation utilisateur à effectuer. Pas encore d'IA automatique ni d'application Android installable. Prochaine tâche : tester la collecte, les fiches et la persistance, puis préparer la migration et l'interface Android.


## Revue de validation 0.3 — 27 décembre 2026

[Rapport de validation](docs/validation-0.3.md). Revue statique effectuée ; validation définitive en attente des tests d’exécution et de la décision du porteur. Ne pas exposer le serveur de démonstration sur Internet. La version 0.3 ne constitue pas la livraison de l’IA ni de l’application Android.

## 21. Mini cahier des charges — améliorations V3 (27 décembre 2026)

**Statut :** feuille de route proposée, à reprendre progressivement. Cette section complète les modules 1 à 20 et ne constitue pas une livraison. Base : prototype 0.3, à tester en exécution.

### Objectif
Rendre GeoDjibouti AI opérationnel pour la collecte, la recherche, le croisement des sources et la production d’analyses géopolitiques sourcées sur Djibouti et l’Afrique de l’Est. L’application reste utilisable sans IA ; validation humaine avant diffusion.

### Améliorations prioritaires

| Module | Résultat attendu | Priorité |
|---|---|---|
| Collecte | Consolider RSS, dates de dernière collecte et erreurs visibles | P1 |
| Recherche | Recherche à la demande par sujet, pays, acteur, période, langue et source | P1 |
| Articles | Fiches, classement, dédoublonnage, archivage, liens originaux | P1 |
| Sources | Répertoire, provenance, langue et qualification documentée | P1 |
| Analyse croisée | Comparer les sources, divergences et dépêches reprises ; ne pas compter une reprise comme confirmation indépendante | P2 |
| Acteurs et relations | Fiches modifiables des États, institutions, personnalités et organisations ; relations documentées | P2 |
| Cartographie | Événements géolocalisés, incertitude, filtres et accès aux sources | P2 |
| Tableau de bord | Événements, acteurs et tendances filtrables | P2 |
| Prospective | Scénarios conditionnels, hypothèses, déclencheurs, conséquences et indicateurs | P3 |
| Assistant IA | Questions sur le corpus, citations et signalement des lacunes | P3 |
| Rapports | Notes de veille et synthèses exportables | P3 |

P1 : indispensable ; P2 : consolidation analytique ; P3 : évolution avancée.

### Exigences fonctionnelles

- Collecter depuis les sources configurées et autorisées ; rechercher ponctuellement sans attendre la collecte générale. Distinguer données récentes, anciennes et de démonstration.
- Pour chaque événement : titre, date, lieu, acteurs, résumé factuel et sources. Distinguer faits rapportés, déclarations, contradictions, informations non confirmées et interprétations.
- Pour chaque acteur : nom, type, pays ou territoire, intérêts documentés, relations, événements et références ; correction et validation manuelles.
- L’assistant cite les documents utilisés et indique les lacunes ; sans source suffisante, le préciser. Exemple : comparer les positions de deux acteurs ou préparer une note sur les ports de la Corne de l’Afrique.
- Les scénarios restent distincts des faits et exposent hypothèses, facteurs déclencheurs, conséquences possibles et indicateurs à surveiller.

### Architecture envisagée

Conserver d’abord Python/SQLite et consolider le prototype avant migration. Modéliser sources, articles, événements, acteurs, relations et scénarios. Évolution possible vers FastAPI, interface responsive, Leaflet et coordonnées documentées. Vercel pour les composants compatibles ; prévoir un hébergement persistant pour base et collecte si nécessaire. PWA Android puis application dédiée selon validation et budget.

### Lots et critères de réception

| Lot | Livrable | Validation |
|---|---|---|
| 1 | Consolidation 0.3 | Démarrage et parcours existants vérifiés |
| 2 | Recherche et collecte | Résultats filtrables, datés, sourcés |
| 3 | Événements et acteurs | Fiches liées aux articles et modifiables |
| 4 | Analyse multisource | Comparaison traçable |
| 5 | Carte et tableau de bord | Filtres et accès aux événements |
| 6 | Assistant IA | Réponses fondées sur le corpus avec citations |
| 7 | Prospective et rapports | Scénarios distincts des faits, export de notes |
| 8 | Déploiement et documentation | Application utilisable et lancement documenté |

### Règles de réalisation

- Préserver les fonctionnalités et données existantes ; vérifier la séparation des bases 0.2 et 0.3 avant migration.
- Travailler sur une branche dédiée, documenter chaque lot, vérifier les parcours fonctionnels et proposer une pull request.
- Ne pas modifier directement main ni fusionner sans validation du porteur.
- Première action : consolider la recherche locale et la collecte 0.3, puis les fiches événements et acteurs.
- Aucun lot de cette feuille de route n’est déclaré terminé sans vérification.
