# GeoDjibouti V3 — lot prototype local

## Démarrage
Depuis prototype-v03 : `python server.py`, puis ouvrir http://127.0.0.1:8080 .
Ne pas exposer ce serveur sur Internet : prototype local sans authentification.
Les données sont dans veille.sqlite3 ; sauvegarder localement et ne pas committer cette base.

## Recherche et analyse
1. Collecter les flux configurés et autorisés. La collecte est à la demande.
2. Rechercher dans le corpus local (pays, thème, source, période). Les dates inconnues sont signalées ; avec un filtre de période elles sont exclues.
3. Annoter les articles avec un identifiant d'événement commun ; comparer les publications.
4. Dans l'atelier V3, rédiger une comparaison, une fiche acteur, une relation ou un scénario ; saisir les liens de preuves et choisir le statut. Le statut validé est une déclaration manuelle, pas une validation automatisée.
5. Vérifier l'indépendance des sources, les reprises d'agence, les dates, les hypothèses et les limites avant diffusion.

## Tests à effectuer
Depuis prototype-v03 : `python -m unittest test_recherche_locale.py`.
Tester aussi : collecte indisponible, dates inconnues, filtres, enregistrement et rechargement des analyses, liens, affichage mobile, absence de trois sources indépendantes.
Les tests n'ont pas été exécutés lors de cette livraison.

## Limites et suite
Recherche sur corpus local uniquement ; pas de recherche web en direct, de génération IA ni de PWA installable. Les fiches et scénarios sont saisis manuellement. La carte existante représente les sources, pas les événements. Les sources, licences, dates d'événement, versions et validations détaillées restent à qualifier ou à développer. Aucun déploiement public ni fusion automatique.
