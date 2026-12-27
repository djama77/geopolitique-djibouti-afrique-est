# Prototype local 0.1

## Démarrage
Télécharger le dépôt (ou les trois fichiers de ce dossier ensemble), puis ouvrir index.html dans un navigateur récent. Aucun serveur ni installation de dépendances requis. Sur Android, ouvrir le fichier dans un navigateur compatible ; le stockage des fichiers locaux dépend du navigateur. Un hébergement HTTP(S) statique est préférable pour des essais reproductibles.

## Fonctionnalités
- Tableau de bord : nombre de sources, publications et événements.
- Recherche locale et filtres pays et thème.
- Ajout manuel de sources et de publications avec lien et résumé autorisé.
- Comparaison des publications partageant le même identifiant d’événement.
- Persistance dans le stockage local du navigateur, si disponible.

## Limites
Données initiales entièrement fictives. Pas de collecte Internet, de carte, de serveur, d’IA, de comptes ni de synchronisation. Les liens s’ouvrent vers les sources originales. La comparaison affiche les publications côte à côte sous forme de liste, sans analyse automatique. Le stockage local peut être effacé par le navigateur ; ne pas y mettre de données sensibles. Ce prototype n’est pas une application Android native ni une PWA installable.

## Vérification manuelle à effectuer
1. Ouvrir index.html et vérifier les deux publications fictives.
2. Filtrer par Djibouti et Commerce, puis saisir un terme absent.
3. Ajouter une source avec une URL HTTP(S), puis une publication.
4. Reprendre l’identifiant demo-port pour afficher la publication dans la comparaison.
5. Recharger et vérifier la persistance ; vérifier le rejet des doublons.
6. Tester l’affichage sur téléphone et consigner les résultats.

Les tests manuels restent à effectuer. Prochaine étape : collecte autorisée et modèle de données persistant côté serveur.
