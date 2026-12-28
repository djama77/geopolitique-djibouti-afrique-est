# GeoDjibouti AI — version en ligne

## Déploiement Vercel
- Projet Vercel : `geodjibouti-ai-platform`.
- Dépôt lié : `djama77/geopolitique-djibouti-afrique-est`.
- Répertoire racine Vercel : `online`.
- Runtime : Node.js 24.x (aligné sur `online/package.json`).
- Région des fonctions : Paris (`cdg1`).
- Branche de production Vercel : `main`.
- La branche `develop/geodjibouti-ai-platform` sert aux déploiements Preview ; ne pas la promouvoir en production avant validation.

## Variables d’environnement
- `OPENAI_API_KEY` : obligatoire pour l’analyse IA (secret serveur). Le statut est exposé sans révéler la clé via `/api/status`.
- `OPENAI_MODEL` : facultatif, modèle de génération à utiliser.
- `GDELT_ALLOWED_DOMAINS` : facultatif, domaines de médias approuvés séparés par des virgules.

Ne jamais placer de secret dans le code navigateur, dans ce dépôt ou dans les paramètres publics.

## Installation sur Android
La version en ligne est préparée comme PWA installable depuis le navigateur Android (menu du navigateur → Installer l’application / Ajouter à l’écran d’accueil). Il s’agit d’une application web installable, pas encore d’un APK natif. Le service worker met en cache le shell de l’application ; les API de veille et d’analyse nécessitent une connexion.

## Fonctionnalités actuelles
- Catalogue régional de 21 sources et candidats ; huit flux activés pour les essais initiaux, avec validation opérationnelle encore nécessaire.
- Filtrage lexical multilingue et priorité Djibouti ; langues traitées : français, anglais, arabe, somali, amharique et swahili (aucun flux amharique activé à ce stade).
- Recherche presse internationale GDELT sur les sept derniers jours, avec secours Google News RSS en cas de limitation temporaire ; les résultats passent aussi par le traitement OSINT.
- Extraction du nom du média lorsque celui-ci est présent dans le titre du flux ; toutes les sources découvertes restent marquées « À vérifier ».
- Exclusion initiale des résultats manifestement sportifs ou culturels.
- Lecture des métadonnées et ouverture de l’article chez l’éditeur.
- Dédoublonnage tenant compte des sources, résolution d'entités régionales et regroupement d'événements candidats.
- Tableau de bord avec une liste distincte des événements candidats, leurs publications, groupes éditoriaux et signaux de contradictions à examiner.
- Analyse d'un dossier multi-publications avec références [S1], [S2]... et limites documentaires.
- Corroboration prudente par groupe éditorial, signaux de contradictions à examiner et notes analytiques avec références [S1], [S2]...
- Historique local des vingt dernières analyses, conservé dans le navigateur sur l’appareil utilisé (non synchronisé entre appareils).
- Analyse IA à la demande à partir du titre et de l’extrait disponible.

## Limites
- Les flux RSS configurés ne couvrent pas encore toute la presse régionale.
- GDELT et Google News indexent des références et ne garantissent ni l’accès au texte intégral ni la vérification des faits. Les moteurs peuvent appliquer des limites temporaires ; le secours RSS n’est pas une source de vérification indépendante.
- L’analyse IA n’extrait pas le contenu complet des pages ; elle utilise le titre, l’extrait RSS et jusqu’à six références associées disponibles dans la session. Elle doit indiquer les limites documentaires et ne pas confondre reprise de dépêche et corroboration indépendante.
- Pas encore de base de données hébergée ni d'historique partagé : l'historique des analyses reste local dans `localStorage`.
- Un schéma PostgreSQL est préparé dans `db/migrations/001_initial_osint_schema.sql`, mais aucune base n'est provisionnée et aucune migration n'a été exécutée.
- L’application n’est pas déclarée prête pour la production tant que les tests, les sources et la configuration IA ne sont pas validés.

## Développement et tests
Dans ce dossier :
- `npm install`
- `npm run check`

Le workflow GitHub Actions exécute automatiquement les vérifications sur les commits de la branche de développement et les Pull Requests vers `main`.
