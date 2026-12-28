# Intégration progressive des moteurs OSINT

**Branche :** `feat/integration-osint-scraping-engine`  
**Dépôt hôte :** `djama77/geopolitique-djibouti-afrique-est`  
**Statut :** lot 0 engagé — cadrage et contrat d'intégration.

## Décision d'architecture

GeoDjibouti AI reste l'application principale et la source de vérité fonctionnelle. Les deux projets externes sont intégrés comme composants isolés :

- **Ethiopian Related News Scraping Engine** : connecteurs de collecte multilingue et extraction de publications.
- **OSINT Monitor** : pipeline de normalisation, dédoublonnage, résolution d'entités, regroupement d'événements et aide à l'analyse.

Aucun remplacement global du frontend, du backend ou du modèle de données existant n'est autorisé dans cette phase.

## Règles de préservation

1. Ne pas modifier la branche `main`.
2. Ne pas écraser les prototypes et modules GeoDjibouti existants.
3. Isoler les adaptateurs sous `backend/integrations/` ou dans le chemin backend déjà en place, après vérification de l'arborescence.
4. Ne pas importer les bases, secrets, sessions Telegram, caches ou données personnelles des projets sources.
5. Conserver pour chaque publication son URL, sa source, ses dates et sa langue.
6. L'IA doit distinguer faits rapportés, déclarations, hypothèses et analyses.
7. Toute synthèse doit pointer vers les publications qui la fondent.
8. Toute collecte doit respecter les conditions d'accès et de réutilisation des sources.

## Périmètre géographique initial

Djibouti, Éthiopie, Somalie, Érythrée, Kenya, Soudan et espaces maritimes de la mer Rouge et du golfe d'Aden. Les extensions régionales seront documentées et configurables.

## Lots

| Lot | Contenu | État |
|---|---|---|
| 0 | Vérification du dépôt, branche dédiée, contrat de données et règles d'intégration | Terminé |
| 1 | Adaptateur du Scraping Engine : RSS/HTML autorisé, langues, provenance | Intégré — 8 flux activés pour essai, disponibilité réelle à confirmer ; aucun flux amharique activé |
| 2 | Adaptateur OSINT Monitor : pipeline et processeurs réutilisables | Terminé — moteur JS raccordé, 45 tests réussis |
| 3 | Normalisation, dédoublonnage intersources et catalogue des sources | Terminé — corroboration prudente, contradictions candidates et notes sourcées ; 52 tests réussis |
| 4 | Persistance et migrations, après validation du backend existant | Préparé — schéma versionné et 3 tests statiques réussis ; base non provisionnée, migration non exécutée |
| 5 | Entités, événements, relations et corroboration | À faire |
| 6 | API et raccordement progressif à l'interface GeoDjibouti | À faire |
| 7 | Tests, sécurité, documentation et recette | À faire |

## Critères d'acceptation

- Les parcours existants de GeoDjibouti restent fonctionnels.
- Les connecteurs peuvent être activés ou désactivés indépendamment.
- Une publication conserve sa provenance et sa date de collecte.
- Le dédoublonnage ne supprime pas les sources distinctes d'un même événement.
- Une synthèse ne présente pas une inférence comme un fait établi.
- Les tests automatisés et les tests de parcours sont documentés avant proposition de fusion.

## État des vérifications

Le README de la branche principale décrit une architecture cible React/Next.js, FastAPI, PostgreSQL/pgvector et PWA, mais le dépôt doit encore être inventorié fichier par fichier avant de choisir les points d'insertion. Les archives sources ont fait l'objet d'un examen statique préalable ; leurs tests d'exécution n'ont pas encore été lancés dans l'environnement du dépôt hôte.

## Réserve de licence et sélection des composants

Les deux archives fournies ne contiennent pas de fichier de licence identifiable. Aucun fichier de code n'est donc recopié dans GeoDjibouti AI. Les nouveaux modules sont réécrits indépendamment à partir du contrat fonctionnel documenté. Avant toute réutilisation directe de code, il faudra obtenir et vérifier la licence ou une autorisation explicite des auteurs.

La liste de sources du Scraping Engine contient des médias de plusieurs pays et régions qui ne relèvent pas tous du périmètre prioritaire de GeoDjibouti AI. Elle ne sera pas importée automatiquement : chaque source devra être qualifiée (pertinence régionale, langue, URL RSS réelle, disponibilité, conditions d'accès et réutilisation).

OSINT Monitor est développé autour d'une pile Python et de services additionnels, tandis que la version en ligne de GeoDjibouti est actuellement une application Node.js/Vercel. Les processeurs seront donc portés ou exposés derrière une frontière de service séparée uniquement après validation du besoin, de la sécurité et du coût opérationnel.

## Lot 1 — catalogue régional et multilingue

Le catalogue régional est ajouté dans `online/api/lib/regional-sources.js`. Il distingue les huit flux activés pour l'essai progressif, les autres sources candidates et les deux sources amhariques pour lesquelles une URL RSS doit encore être confirmée.

Langues normalisées par le contrat : français (`fr`), anglais (`en`), arabe (`ar`), somali (`so`), amharique (`am`) et swahili/kiswahili (`sw`). Les langues déclarées par le flux sont transmises au modèle commun ; les termes régionaux sont étendus aux écritures arabe et éthiopienne ainsi qu'à des termes somalis et swahilis.

La collecte est limitée à huit requêtes simultanées pour éviter de solliciter sans contrôle un grand nombre de sites. Les sources candidates ne sont pas réputées validées : chaque flux peut être indisponible et son erreur est isolée sans bloquer les autres. La validation opérationnelle doit mesurer les réponses RSS réelles, la pertinence des articles et les conditions d'accès avant de déclarer les sources fiables.

**Limite connue :** la prise en charge du code langue amharique est prête, mais aucun flux amharique n'est activé tant qu'une URL RSS adaptée n'a pas été vérifiée.

## Lot 2 — dédoublonnage, entités et événements

Un moteur indépendant est ajouté dans `online/api/lib/osint-processing.js`. Il reprend les principes fonctionnels utiles d'OSINT Monitor sans importer ses dépendances Python ni son code source.

- Dédoublonnage exact et proche, avec fenêtre temporelle configurable.
- Comparaison tenant compte de la source : une publication d'un autre média n'est pas supprimée parce qu'elle ressemble à une première publication.
- Conservation de rapprochements intersources comme candidats de corroboration.
- Résolution déterministe d'entités géographiques, institutionnelles et d'infrastructures régionales ; pas de profilage individuel.
- Regroupement prudent d'articles en événements candidats, sur similarité textuelle, entités communes et proximité temporelle.
- Explication des rapprochements et statut explicite `candidate_requires_human_review`.

Le moteur est raccordé au résultat de l'API RSS sans retirer les champs historiques. Il n'évalue pas la véracité d'une information et ne transforme pas le nombre de sources en preuve : la corroboration reste à examiner par un analyste.

## Lot 3 — corroboration, contradictions et notes sourcées

Le travail commence par une couche d'évidence explicable. Les sources sont regroupées par éditeur ou groupe éditorial afin de ne pas compter quatre éditions linguistiques d'un même média comme quatre confirmations indépendantes. Les résultats distinguent « source unique » et « plusieurs groupes éditoriaux à examiner » ; aucun niveau « confirmé » n'est attribué par simple comptage.

Les contradictions sont des signaux candidats détectés à partir de formulations explicites d'affirmation et de démenti, avec entités et contenu textuel communs. Elles ne sont pas tranchées automatiquement.

Les notes analytiques doivent contenir des références stables (S1, S2...), les URL, dates, éditeurs, extraits réellement disponibles et les limites documentaires. Les titres et extraits RSS ne seront jamais présentés comme une lecture intégrale des articles.

Le lot 3 ajoute également un identifiant de groupe éditorial au catalogue. Les différentes éditions linguistiques de BBC sont ainsi regroupées sous un même groupe pour éviter de les compter comme plusieurs éditeurs indépendants. L'API d'analyse renvoie désormais une liste de références [S1], [S2]... et filtre les publications associées vers des domaines autorisés.

## Lot 4 — audit préalable de la persistance

Avant d'ajouter une base de données, l'architecture existante est contrôlée : application Vercel/Node.js, API serverless et stockage navigateur déjà utilisé par le prototype. Aucune base relationnelle n'est actuellement déclarée dans les dépendances du sous-projet en ligne.

Le schéma cible sera proposé sans exécution de migration et sans supposer qu'un service PostgreSQL est déjà provisionné. Les migrations ne seront activées qu'après validation du moteur, de l'environnement, des variables de connexion et de la stratégie de sauvegarde.

## Lot 5 — raccordement du tableau de bord

Le tableau de bord conservera la liste des articles et l'historique local existants. Un espace distinct affichera les événements candidats, le nombre de groupes éditoriaux, les contradictions potentielles et les références sources. La sélection d'un événement ouvrira un dossier de lecture avec les publications associées et les limites de l'analyse.

Les événements issus de la recherche presse internationale devront utiliser le même contrat de traitement que ceux des flux RSS. Aucun contenu d'article intégral ne sera inventé ou présenté si seul un extrait est disponible.

## Bilan de la première intégration des cinq volets demandés

Les cinq volets ont maintenant une première implémentation dans la branche dédiée :

1. Catalogue et collecte régionale multilingue.
2. Dédoublonnage, résolution d'entités et événements candidats.
3. Corroboration prudente, signaux de contradictions et notes sourcées.
4. Schéma PostgreSQL versionné et documentation de migration, sans exécution.
5. API et tableau de bord : liste des événements, publications, groupes éditoriaux, contradictions potentielles et analyse d'un dossier.

Le contrôle automatisé le plus récent réussit avec 55 tests sur 55. Ce contrôle vérifie la syntaxe, les fonctions et la structure statique du schéma ; il ne remplace pas une recette navigateur Android/desktop, une vérification en direct de chaque flux RSS ni un test PostgreSQL réel.

Aucune fusion n'est autorisée à ce stade. La PR reste en brouillon jusqu'à revue des changements et recette opérationnelle.
