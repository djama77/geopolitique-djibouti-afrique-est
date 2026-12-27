# Cahier des charges V3 — Extension intelligence géopolitique

## 1. Objet
Complément au cahier des charges du README. Les 16 modules initiaux sont conservés. Les quatre nouveaux modules portent les numéros 17 à 20 pour éviter les collisions. Statut : spécification, non développée.

## 2. Module 17 — Veille d’actualité à la demande
- Question en langage naturel, filtres pays, thème, langue, période.
- Interrogation de flux RSS et API autorisés ; recherche web via fournisseur autorisé si configuré.
- Résultats triés par date de publication, source et pays ; distinguer date de publication, événement et collecte.
- Afficher titre, éditeur, lien, date, résumé court autorisé et heure de recherche.
- Signaler sources indisponibles, couverture partielle, absence de résultat et limites.
- Enregistrer une recherche en dossier ; règles d’alertes facultatives.
- Critère : une recherche sur Djibouti renvoie des résultats datés et liés, ou explique l’absence de résultats.

## 3. Module 18 — Analyse croisée multi-sources
- Regrouper les publications concernant le même événement.
- Viser au moins trois sources indépendantes de perspectives différentes ; signaler si ce seuil n’est pas atteint. Une reprise d’agence n’est pas une source indépendante.
- Distinguer faits corroborés, déclarations attribuées, interprétations et éléments non vérifiés.
- Tableau comparatif : source, date, affirmation, éléments concordants, divergences et limites.
- Conserver liens et provenance pour chaque affirmation ; validation humaine avant publication.
- Critère : aucune affirmation présentée comme vérifiée sans éléments probants accessibles.

## 4. Module 19 — Analyse géopolitique
- Fiches acteurs : États, institutions et organisations ; intérêts déclarés et hypothèses clairement séparés.
- Relations documentées, partenariats, accords, capacités publiques et dépendances.
- Axes : ports, corridors commerciaux, dette, énergie, investissements et coopération.
- Cartographie des relations et chronologie ; ne pas inventer de liens.
- Notes datées, sources, niveau de confiance motivé et limites.
- Critère : chaque relation et constat est traçable à une source ou identifié comme hypothèse.

## 5. Module 20 — Prospective et scénarios
- Question, horizon, situation de référence et hypothèses explicites.
- Produire 3 à 4 scénarios distincts : continuité, dégradation, escalade, désescalade selon pertinence.
- Pour chacun : déclencheurs, acteurs, conséquences, indicateurs observables, sources, incertitudes.
- Probabilités facultatives, estimations subjectives datées et justifiées ; ne pas afficher de précision artificielle. Si scénarios exclusifs et exhaustifs, total 100 % ; sinon expliquer leur chevauchement.
- Validation par analyste avant diffusion ; historique des révisions.
- Évaluation rétrospective sur événements passés sans fuite d’informations futures ; documenter les erreurs et limites.
- Critère : scénarios reproductibles, hypothèses et indicateurs consultables ; aucune prédiction présentée comme certaine.

## 6. Modifications des modules existants
- Module 2 : flux et API autorisés de médias, agences et bases événementielles ; qualification préalable des licences.
- Module 10 : recherche en direct si configurée, citations datées, abstention si preuves insuffisantes.
- Module 11 : relier risques, scénarios, indicateurs, horizon et justification.
- Modules 3, 9, 12 et 16 : enrichir métadonnées, dossiers, alertes et recherche pour ces nouveaux usages.

## 7. Sources candidates à qualifier
Le Monde Afrique, RFI Afrique, Jeune Afrique, Horn Review, Garowe Online, Al Jazeera, AFP, Reuters, ACLED et GDELT. Disponibilité, conditions, coût, accès et droits de réutilisation à vérifier individuellement. Aucune intégration automatique présumée autorisée. Les liens d’articles cités dans la demande sont des pistes de recherche, non des faits vérifiés.

## 8. Garde-fous
- Respecter les conditions d’utilisation et licences ; aucun contournement de péage ou d’accès.
- Privilégier RSS, API et accords autorisés. Conserver seulement les métadonnées et résumés permis ; pas de republication intégrale sans droit.
- Citer source et date, conserver la provenance et distinguer information et interprétation.
- Validation humaine des analyses et scénarios avant diffusion ; corrections et historique.
- Limiter les données personnelles, exclure le suivi individuel intrusif.
- Ne pas envoyer de contenu confidentiel à un fournisseur IA sans autorisation.
- Présenter clairement les lacunes et l’incertitude ; ne pas inventer de sources.

## 9. Données supplémentaires
Entités : requête, résultat, événement, affirmation, preuve, source, acteur, relation, scénario, hypothèse, indicateur, validation et évaluation rétrospective.
Chaque objet analytique conserve auteur, dates, sources, version et statut de validation.

## 10. Interface web et Android
Ajouter les vues Recherche d’actualité, Comparaison des sources, Acteurs et relations, Scénarios. Interface responsive ; PWA en premier, application Android dédiée ultérieure. Afficher date de dernière actualisation et état hors connexion.

## 11. Développement progressif
1. Qualifier les sources et droits ; définir le modèle de données.
2. Prototype de recherche à la demande sur un petit corpus autorisé.
3. Comparaison multi-sources avec citations.
4. Fiches acteurs et relations documentées.
5. Scénarios, validation et évaluation rétrospective.
6. Intégration mobile, tests et documentation.
Les phases sont indépendantes du calendrier ; reprendre par petites séances selon disponibilité.

## 12. Tests et réception
Tester doublons, sources indisponibles, dates ambiguës, contradictions, sources insuffisantes, citations, droits d’accès et affichage Android. Mesurer la qualité des citations, la couverture et la pertinence sur un corpus de référence. Documenter les limites avant mise en production.

## 13. Budget et décisions ouvertes
Évaluer coûts des API, licences, hébergement et IA avant engagement. Priorité au prototype à faible coût. Choix du fournisseur de recherche et du modèle IA à valider. Aucun abonnement souscrit.
