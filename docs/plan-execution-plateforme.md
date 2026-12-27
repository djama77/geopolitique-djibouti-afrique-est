# Reprise effective — GeoDjibouti AI (branche de développement)

## Décisions validées
- Plateforme complète.
- Priorité éditoriale : Djibouti.
- Profondeur par défaut : synthèse géopolitique structurée.
- Couverture secondaire : Éthiopie, Somalie, Érythrée, Corne de l’Afrique, mer Rouge et Afrique de l’Est.
- Actualités mondiales retenues uniquement si leur lien avec les enjeux régionaux est explicite.

## Lots de réalisation
1. **Socle et interface** : tableau de veille, filtres, sélection d’un article, lecteur et panneau d’analyse défilant.
2. **Veille qualifiée** : sources autorisées, collecte planifiée, filtres géographiques et dédoublonnage.
3. **Lecture documentaire** : métadonnées, extrait autorisé, lien vers l’éditeur, date et provenance.
4. **Analyse IA** : synthèse, faits/déclarations/interprétations, intérêt pour Djibouti, acteurs, impacts, incertitudes et références.
5. **Prospective** : scénarios conditionnels, horizons, déclencheurs et indicateurs de suivi.
6. **Persistance, tests et déploiement** : base hébergée, historique, sécurité, tests d’intégration et Vercel.

## Deuxième tranche codée dans cette branche
- Le collecteur RSS filtre désormais les articles sur des mots-clés explicites associés à Djibouti, l’Éthiopie, la Somalie, l’Érythrée, la Corne de l’Afrique, la mer Rouge et certains enjeux régionaux.
- Les articles sont classés avec une priorité Djibouti et un score thématique ; les actualités Afrique génériques sans correspondance sont écartées.
- Les URL sont normalisées pour réduire les doublons et les paramètres de suivi ; les dates et résumés disponibles sont conservés.
- L’interface affiche la priorité éditoriale et les thèmes détectés.
- Ajout de tests Node natifs sur la pertinence, la normalisation des URL, la sécurité du schéma, l’extraction RSS et le dédoublonnage.
- Le nettoyage du HTML renvoyé par le modèle IA n’autorise plus les attributs HTML ni les balises actives.

## Première tranche codée dans cette branche
- Refonte de `online/index.html` : interface responsive en deux panneaux, veille filtrée par périmètre régional, recherche, période, sélection d’article, ouverture de la source et zone d’analyse scrollable.
- Ajout de `online/api/analyse.js` : endpoint d’analyse à la demande avec contrôle de méthode, validation d’URL, liste de domaines autorisés, variable secrète `OPENAI_API_KEY`, modèle configurable `OPENAI_MODEL`, réponses d’erreur explicites.
- L’analyse est volontairement prudente : elle ne doit pas prétendre avoir lu l’article complet lorsque seuls les métadonnées et l’extrait du flux sont disponibles.

## Configuration requise avant l’analyse IA en production
Dans Vercel, définir `OPENAI_API_KEY` comme variable secrète. Optionnel : `OPENAI_MODEL`. Ne jamais inscrire la clé dans le dépôt ni dans le navigateur.

## Points restant bloquants / à traiter dans les lots suivants
- Les deux flux actuels (BBC Afrique et ONU Info Afrique) restent généralistes et insuffisants pour une veille complète centrée Djibouti. Le filtrage lexical améliore la pertinence mais ne garantit pas une classification parfaite. Chaque source supplémentaire devra être vérifiée (flux actif, langue, périmètre, conditions d’utilisation et droit de republication des extraits).
- Le filtrage géographique par mots-clés est une première barrière, pas une classification sémantique parfaite ; il doit être renforcé côté collecte et testé.
- L’endpoint IA n’effectue pas de recherche documentaire externe et ne télécharge pas le texte intégral des articles. La synthèse est limitée aux informations transmises.
- Pas encore de base de données hébergée, de planificateur de collecte ni d’historique multi-utilisateur.
- Les tests automatisés et le contrôle de sécurité doivent précéder la mise en production.

## Gouvernance Git
- Branche de travail : `develop/geodjibouti-ai-platform`.
- La branche `main` ne doit recevoir aucune modification directe.
- **Constat au démarrage** : l’API GitHub indique que `main` n’est actuellement pas protégée (`protected: false`). La connexion GitHub disponible ne permet pas de lire ou modifier les règles de protection (403 sur l’endpoint de protection). Il faut activer dans GitHub Settings → Branches une règle exigeant une PR et empêchant les push directs avant toute fusion.
- Aucune fusion automatique n’est autorisée. La PR et ses vérifications doivent être présentées pour validation.

## Vérifications minimales avant fusion
- `npm install` dans `online`.
- Vérification syntaxique de tous les fichiers JavaScript serveur.
- Tests des méthodes HTTP, des URL autorisées/refusées, des entrées manquantes et du comportement sans clé IA.
- Tests de pertinence : un article Djibouti est retenu ; un article sans lien régional est écarté.
- Vérification mobile/desktop, liens externes sûrs, affichage des erreurs et absence de clé dans le bundle client.
- Déploiement Preview Vercel et validation humaine avant fusion.
