# Journal du projet GeoDjibouti AI

## Séance 001 — 27 décembre 2026
- Création du dépôt et du cahier des charges.
- Proposition de prototype minimal et inventaire de huit sources institutionnelles.
- Périmètre et qualification des sources à valider.

## Séance 002 — 27 décembre 2026
- Création du registre des sources.
- Documentation de l’architecture prévisionnelle.
- Mise en place de la feuille de route et du journal.
- Prochaine tâche : vérifier les sources et préparer le modèle de données.

## Modèle pour les prochaines séances
### Séance
- Date :
- Objectif :
- Réalisations :
- Tests et résultats :
- Difficultés et décisions :
- Prochaine tâche :
- Commit :

## Séance 003 — Extension V3
- Réalisé : spécification des modules 17 à 20, adaptations des modules existants et garde-fous.
- Document : [Cahier des charges V3](../cahier-des-charges-v3.md).
- Décision : conserver la numérotation initiale ; ajouter quatre modules sans supprimer les précédents.
- Prochaine tâche : qualifier les sources candidates et définir les données du prototype. Aucun module nouveau n'est encore développé.

## Séance 003 — Préparation du prototype
- Repérage documentaire des pages IGAD, Union africaine et Banque mondiale ; droits et flux non vérifiés.
- Proposition du modèle de données V1 et maquette fonctionnelle du tableau de bord.
- À valider : périmètre, sources, modèle et maquette. Aucun développement applicatif effectué.
- Suite : compléter la qualification puis initialiser le prototype.

## Séance 004 — Prototype local 0.1
- Créés : prototype/index.html, style.css, app.js et guide de démarrage.
- Fonctions : recherche locale, filtres, sources, import manuel, comparaison par événement, stockage navigateur.
- Limites : données fictives ; aucune collecte Internet, IA ou carte. Tests manuels non effectués.
- Suite : tester sur ordinateur et Android, puis intégrer la collecte autorisée.


## Mise à jour — prototype 0.2

- Ajout de `prototype-v02/` : serveur Python local, collecte RSS/Atom à la demande, stockage SQLite, filtres, comparaison manuelle et carte schématique des sources.
- Démarrage : `python prototype-v02/server.py`, puis ouvrir http://127.0.0.1:8080.
- À valider : disponibilité des flux, collecte réelle, persistance, affichage mobile et tests de comparaison.
- Restent à réaliser : qualification des sources, acteurs, analyse IA, géolocalisation des événements, planification, PWA et version Android. Prototype non destiné à une exposition publique.


## Consolidation et point de reprise

La base de reprise est le prototype 0.2 ; le prototype 0.1 est conservé séparément. Voir [Validation et reprise](docs/validation-et-reprise.md) depuis la racine (dans docs, voir validation-et-reprise.md). La fusion fonctionnelle complète et les tests d’exécution restent à réaliser. Prochaine étape : tester la collecte, la persistance et la comparaison, puis unifier les interfaces. Consigner les résultats avant de poursuivre.


## Point de reprise — prototype 0.3

Le dossier `prototype-v03/` reprend la veille RSS, SQLite, les filtres et la comparaison de la 0.2. Il ajoute des fiches manuelles acteurs et scénarios avec références. Démarrage : `python prototype-v03/server.py`, puis http://127.0.0.1:8080. Base distincte de la 0.2 : aucune migration automatique. Tests d'exécution et validation utilisateur à effectuer. Pas encore d'IA automatique ni d'application Android installable. Prochaine tâche : tester la collecte, les fiches et la persistance, puis préparer la migration et l'interface Android.
