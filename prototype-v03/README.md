# GeoDjibouti AI — prototype 0.3

Base issue du prototype 0.2 : veille RSS à la demande, SQLite, recherche, comparaison manuelle et carte schématique des sources. Ajout de fiches acteurs et scénarios saisies manuellement avec références.

## Démarrage
Python 3 : depuis la racine, lancer `python prototype-v03/server.py`, puis ouvrir http://127.0.0.1:8080 sur le même ordinateur. Internet requis pour les flux. Ne pas exposer ce serveur de démonstration sur Internet. La base locale est créée dans ce dossier.

## Essai
1. Collecter les flux ; vérifier les erreurs et ouvrir les sources originales.
2. Annoter deux articles avec un identifiant commun, puis comparer.
3. Créer une fiche acteur et une fiche scénario ; ajouter les références et vérifier leur présence après redémarrage.
4. Vérifier les doublons et l'affichage sur mobile.

## Limites
Les flux doivent être vérifiés. Pas d'IA automatique, de géolocalisation des événements, de comptes, de synchronisation ni d'application Android installable. La carte représente les coordonnées déclarées des sources, pas les événements. Les fiches sont des notes humaines, non des conclusions vérifiées. Tests d'exécution et validation utilisateur à réaliser.
