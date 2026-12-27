# Modèle de données V1 — proposition

## Principes
PostgreSQL ; identifiants UUID ; dates horodatées en UTC ; liens de provenance obligatoires. Proposition à valider avant migration. Les données de démonstration sont fictives.

## Entités
| Entité | Champs principaux |
|---|---|
| source | id, nom, url, type, pays, langue, licence, statut_qualification, date_verification |
| publication | id, source_id, url, titre, resume_autorise, date_publication, date_collecte, langue |
| evenement | id, titre, date_debut, date_fin, precision_date, pays, theme, statut |
| localisation | id, evenement_id, latitude, longitude, precision, source_id |
| affirmation | id, evenement_id, texte, nature (fait/declaration/hypothese), statut |
| preuve | id, affirmation_id, publication_id, extrait_autorise, concordance |
| acteur | id, nom, type, pays, description |
| relation | id, acteur_a, acteur_b, type, debut, fin, preuve_id |
| dossier | id, titre, theme, auteur, statut |
| scenario | id, dossier_id, horizon, hypothese, consequences, incertitude |
| indicateur | id, scenario_id, libelle, source_id, date_observation |
| validation | id, objet_type, objet_id, auteur, date, decision, commentaire |
| recherche | id, requete, filtres, date, statut, couverture |

## Relations
Une source possède plusieurs publications. Une publication peut documenter plusieurs événements via les preuves. Un événement peut avoir plusieurs affirmations et localisations. Les relations entre acteurs doivent être sourcées. Un dossier regroupe des événements et scénarios via des tables de liaison.

## Règles de qualité
- URL de publication et source uniques pour dédoublonnage ; conserver les versions et dates de collecte.
- Séparer date de publication et date de l’événement ; accepter une date inconnue.
- Coordonnées facultatives et précision explicite ; ne pas inventer de position.
- Statuts : brouillon, à vérifier, validé, corrigé, retiré.
- Une affirmation validée exige une preuve accessible et une décision humaine.
- Les scénarios restent des hypothèses ; conserver horizon, sources et incertitudes.
- Ne stocker que les contenus autorisés ; aucune clé API dans les données.

## Périmètre minimal
Sources, publications, événements, affirmations, preuves et validations. Les autres entités seront ajoutées progressivement après validation du prototype.

## Critères de réception
Créer une source et une publication ; relier un événement à une preuve ; retrouver sa provenance ; refuser une validation sans preuve ; gérer doublons et dates inconnues. Tests à réaliser.
