# GeoDjibouti AI — prototype 0.2
## Démarrage
Python 3, bibliothèque standard uniquement. Depuis ce dossier : `python server.py` puis ouvrir http://127.0.0.1:8080 . Une connexion Internet est nécessaire pour la collecte RSS. Le serveur écoute uniquement sur la boucle locale ; ne pas exposer sur Internet.

## Fonctions
- Collecte à la demande de flux RSS/Atom configurés dans feeds.json ; titres, liens et métadonnées, sans copie des articles.
- SQLite : dédoublonnage par URL et persistance des notes et identifiants d'événements.
- Recherche et filtres, catalogue des sources, comparaison manuelle par événement.
- Carte schématique des coordonnées déclarées des sources (pas des événements).
- Les flux proposés sont des exemples à vérifier ; leur disponibilité et leurs conditions d'utilisation doivent être contrôlées.

## Essais à réaliser
1. Lancer le serveur et ouvrir l'interface.
2. Collecter, consulter les erreurs éventuelles et les liens originaux.
3. Relancer la collecte : pas de doublons par URL.
4. Annoter deux articles avec un identifiant commun puis ouvrir Comparaison.
5. Redémarrer et vérifier la persistance ; tester l'affichage sur mobile via un hébergement de test adapté.

## Limites
Pas d'analyse IA automatique, de géocodage des événements, de comptes, de synchronisation, de PWA ni d'application Android native. La collecte dépend des flux et des droits d'utilisation. Pas de planification automatique. Le serveur est un prototype local, non destiné à une exposition publique. Le fichier SQLite est créé au lancement ; ne pas le versionner.
