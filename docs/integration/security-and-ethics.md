# Sécurité, conformité et garde-fous éditoriaux

## Périmètre autorisé

L'intégration porte sur des sources publiques ou explicitement autorisées : flux RSS, API documentées, pages publiques consultables et imports documentaires autorisés. Elle n'ajoute pas de contournement d'authentification, de collecte de comptes privés ou de surveillance de personnes.

Les connecteurs de réseaux sociaux ou de messageries ne sont pas activés par défaut. Toute activation devra faire l'objet d'une vérification des conditions d'utilisation, de la base légale et des paramètres de confidentialité applicables.

## Sécurité technique

- Aucun secret, jeton, mot de passe, fichier de session ou identifiant de développement dans Git.
- Authentification obligatoire avant exposition publique de l'API.
- CORS limité aux origines de l'application.
- Ports de base de données et de cache non exposés publiquement par défaut.
- Configuration par variables d'environnement et valeurs de développement non sensibles.
- Journalisation sans contenu sensible ni secret.
- Limitation de débit, délais réseau, validation des URL et gestion explicite des erreurs.
- Dépendances versionnées et vérifiées avant déploiement.

## Qualité analytique

- Une publication n'est pas une preuve suffisante à elle seule.
- Distinguer une déclaration, un fait documenté, une interprétation et une hypothèse.
- Afficher les URL et dates de toutes les sources utilisées dans une synthèse.
- Signaler les contradictions et les données manquantes.
- Les scores et scénarios sont des aides à l'analyse, pas des probabilités certaines.
- Toute note destinée à diffusion doit être validée par un analyste humain.
