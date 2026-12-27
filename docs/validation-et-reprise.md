# Validation et reprise du projet GeoDjibouti AI

## État consolidé
Le dépôt regroupe le cahier des charges, la feuille de route et les prototypes 0.1 (navigateur local) et 0.2 (serveur Python et SQLite). La version 0.2 est la base de reprise ; la 0.1 reste une démonstration indépendante. Il ne s'agit pas encore d'une fusion technique complète des deux interfaces.

## Périmètre de la version 0.2
- Collecte RSS/Atom à la demande depuis feeds.json, liens et métadonnées.
- Persistance SQLite, dédoublonnage par URL.
- Recherche, filtres, catalogue, comparaison par identifiant d'événement et annotation manuelle.
- Carte schématique des coordonnées déclarées des sources, non des événements.

## Validation
- [x] Présence des fichiers et documentation de démarrage vérifiées dans le dépôt.
- [ ] Exécution du serveur et test de la collecte réelle.
- [ ] Vérification des flux, conditions d'utilisation et erreurs réseau.
- [ ] Vérification des doublons et de la persistance après redémarrage.
- [ ] Vérification de l'annotation et de la comparaison.
- [ ] Test de l'affichage sur Android.
- [ ] Validation fonctionnelle par le porteur du projet.

Aucune validation d'exécution n'est revendiquée à ce stade. Les données et résultats des flux doivent être vérifiés avant exploitation.

## Démarrage
Depuis la racine : `python prototype-v02/server.py`, puis ouvrir http://127.0.0.1:8080 sur le même ordinateur. Python 3 et Internet sont nécessaires pour la collecte. Ne pas exposer ce serveur de démonstration sur Internet.

## Reprise ultérieure
1. Exécuter les tests et consigner date, résultat, environnement et anomalies.
2. Corriger les anomalies et valider les flux autorisés.
3. Unifier les fonctions utiles de 0.1 et 0.2 dans une interface commune.
4. Ajouter catalogue qualifié et fiches acteurs ; distinguer faits, opinions et hypothèses.
5. Développer comparaison multi-sources et scénarios avec références vérifiables.
6. Ajouter carte des événements avec coordonnées vérifiées.
7. Préparer une PWA puis une version Android installable et testée.
8. Étudier l'assistance IA avec validation humaine et traçabilité.

## Journal de reprise
À chaque session, consulter README.md, docs/roadmap.md et docs/journal/journal-projet.md. Enregistrer les modifications, tests réalisés, limites et prochaine tâche avant de terminer.


## Point de reprise — prototype 0.3

Le dossier `prototype-v03/` reprend la veille RSS, SQLite, les filtres et la comparaison de la 0.2. Il ajoute des fiches manuelles acteurs et scénarios avec références. Démarrage : `python prototype-v03/server.py`, puis http://127.0.0.1:8080. Base distincte de la 0.2 : aucune migration automatique. Tests d'exécution et validation utilisateur à effectuer. Pas encore d'IA automatique ni d'application Android installable. Prochaine tâche : tester la collecte, les fiches et la persistance, puis préparer la migration et l'interface Android.


## Revue de validation 0.3 — 27 décembre 2026

[Rapport de validation](validation-0.3.md) (depuis la racine : docs/validation-0.3.md). Revue statique effectuée ; validation définitive en attente des tests d’exécution et de la décision du porteur. Ne pas exposer le serveur de démonstration sur Internet. La version 0.3 ne constitue pas la livraison de l’IA ni de l’application Android.
