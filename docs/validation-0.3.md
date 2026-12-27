# Validation de la version 0.3 — 27 décembre 2026

## Décision
**Validation définitive non prononcée.** Revue documentaire et statique réalisée sur les fichiers de prototype-v03 ; aucun test d'exécution ni de collecte réelle effectué pendant cette séance. Le périmètre 0.3 est un prototype local, pas la plateforme finale.

## Contrôles statiques
- Présence du serveur Python, de l'interface, du JavaScript, de la configuration RSS et du guide : constatée.
- Le serveur prévoit SQLite, dédoublonnage par URL, fiches acteur/scénario et annotation.
- Les deux flux configurés restent à vérifier en conditions réelles.
- La carte représente les sources et non les événements.
- Les bases 0.2 et 0.3 sont distinctes ; migration non réalisée.
- IA, PWA et application Android non livrées.

## Réserves avant réception
1. Exécuter le serveur et vérifier les routes et l'affichage.
2. Tester chaque flux, erreurs réseau, doublons et persistance après redémarrage.
3. Tester annotation, comparaison et fiches avec références.
4. Vérifier la consultation sur Android ; aucune application Android installable à ce stade.
5. Vérifier les droits d'utilisation des sources.
6. Limiter l'exposition des fichiers locaux : le serveur statique sert le dossier du prototype, qui contient la base SQLite. Ne pas exposer ce serveur sur Internet.
7. Faire valider les résultats par le porteur du projet.

## Procédure de réception
Depuis la racine : `python prototype-v03/server.py`, puis ouvrir http://127.0.0.1:8080.
Consigner pour chaque essai : date, environnement, résultat attendu, résultat obtenu, anomalie et décision. Utiliser des données de test sans informations personnelles.

## Critères de clôture
Tous les essais essentiels réussis, réserves levées ou acceptées explicitement, décision humaine datée. La validation de 0.3 ne vaut pas réception des modules futurs.
