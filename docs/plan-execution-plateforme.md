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

## Quatrième tranche de fiabilisation
- Le filtre exige maintenant au moins un thème central (Djibouti, Éthiopie, Somalie, Érythrée, Corne, mer Rouge, Afrique de l’Est ou IGAD). Les sujets génériques sur le Soudan ou le Kenya ne sont plus retenus sans lien central explicite.
- Les résultats GDELT sont limités aux langues française, anglaise, somalie et arabe lorsque la langue est fournie.
- Les résultats de recherche externe sont marqués « À vérifier » ; leur présence dans l’index n’équivaut pas à une validation éditoriale. GDELT a renvoyé une limitation temporaire (HTTP 429) lors du test réel ; le fallback RSS Google News a donc été ajouté.
- Les titres strictement identiques sont dédoublonnés même lorsque les URL diffèrent.
- Le tableau de veille classe les articles portant sur Djibouti avant les autres résultats et indique la nature de la source.
- Les titres de Google News sont séparés de leur suffixe média lorsque celui-ci est disponible ; le nom de l’éditeur est affiché, mais la source reste signalée comme non qualifiée.
- Les contenus manifestement sportifs ou culturels sont exclus du corpus géopolitique.

## Septième tranche — historique local
- Ajout d’un historique local des vingt dernières analyses réussies, avec accès à la lecture depuis l’interface.
- Les données sont stockées dans le navigateur de l’appareil et ne sont pas synchronisées entre appareils ; une base hébergée reste à prévoir pour un historique multi-utilisateur.
- Le rendu de l’historique applique un nettoyage HTML côté client et valide les liens HTTPS.

## Sixième tranche — installation mobile
- Ajout du manifeste PWA, de l’icône et d’un service worker pour mettre en cache le shell de l’application.
- Les routes API restent en réseau uniquement afin d’éviter de présenter des données d’actualité périmées comme nouvelles.
- Le site peut être installé depuis un navigateur Android ; ce livrable est une PWA et non un APK natif.
- La CI vérifie la syntaxe du service worker et la validité JSON du manifeste.

## Cinquième tranche — comparaison documentaire
- Lorsqu’un article est sélectionné, l’interface repère jusqu’à cinq publications associées dans les résultats déjà chargés, en privilégiant des médias différents.
- Ces références sont affichées avec leur éditeur, date et statut de qualification ; elles sont transmises à l’API d’analyse (maximum six) pour contextualiser la synthèse.
- Le prompt demande de distinguer confirmations indépendantes et reprises d’une même dépêche, et traite les titres/extraits comme des données non fiables.
- L’API accepte les URL Google News HTTPS en plus des domaines média approuvés ; les URL associées sont validées au format HTTPS avant transmission.

## Troisième tranche codée dans cette branche
- Ajout d’une recherche de presse internationale via GDELT DOC, avec un flux Google News RSS en secours lorsque le moteur principal est temporairement limité. La recherche cible Djibouti et les pays/enjeux voisins.
- Recherche sur les sept derniers jours, résultats normalisés, filtrés par pertinence et dédoublonnés ; Djibouti est classé en priorité.
- Bouton « Recherche presse internationale » dans l’interface, ajout des nouveaux résultats à la veille existante.
- Liste de domaines de médias autorisés pour l’analyse IA élargie ; possibilité de compléter la liste via la variable secrète/configuration `GDELT_ALLOWED_DOMAINS` (domaines séparés par des virgules).
- Tests unitaires de conversion des dates GDELT et de pertinence des résultats.

## Première tranche codée dans cette branche
- Refonte de `online/index.html` : interface responsive en deux panneaux, veille filtrée par périmètre régional, recherche, période, sélection d’article, ouverture de la source et zone d’analyse scrollable.
- Ajout de `online/api/analyse.js` : endpoint d’analyse à la demande avec contrôle de méthode, validation d’URL, liste de domaines autorisés, variable secrète `OPENAI_API_KEY`, modèle configurable `OPENAI_MODEL`, réponses d’erreur explicites.
- L’analyse est volontairement prudente : elle ne doit pas prétendre avoir lu l’article complet lorsque seuls les métadonnées et l’extrait du flux sont disponibles.

## Configuration requise avant l’analyse IA en production
Dans Vercel, définir `OPENAI_API_KEY` comme variable secrète. Optionnel : `OPENAI_MODEL` et `GDELT_ALLOWED_DOMAINS` (liste de domaines séparés par des virgules pour les médias approuvés). Ne jamais inscrire les clés dans le dépôt ni dans le navigateur.

## Points restant bloquants / à traiter dans les lots suivants
- Les deux flux actuels (BBC Afrique et ONU Info Afrique) restent généralistes et insuffisants pour une veille complète centrée Djibouti. Le filtrage lexical améliore la pertinence mais ne garantit pas une classification parfaite. Chaque source supplémentaire devra être vérifiée (flux actif, langue, périmètre, conditions d’utilisation et droit de republication des extraits).
- Le filtrage géographique par mots-clés est une première barrière, pas une classification sémantique parfaite ; il doit être renforcé côté collecte et testé.
- L’endpoint IA ne télécharge pas le texte intégral des articles. La recherche GDELT fournit des références (titre, URL, domaine et date) ; elle ne constitue pas une vérification des faits ni un accès garanti au texte intégral. La synthèse doit signaler ces limites.
- Pas encore de base de données hébergée, de planificateur de collecte ni d’historique multi-utilisateur.
- Les tests automatisés et le contrôle de sécurité doivent précéder la mise en production. La recherche GDELT doit être surveillée pour les faux positifs ; les résultats restent à vérifier par un analyste.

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
