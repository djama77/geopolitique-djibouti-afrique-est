# GeoDjibouti AI — Point de reprise après cahier des charges consolidé V3

## Référentiel
- Cahier des charges initial : README.md, sections 1 à 15.
- Extension : [V3](cahier-des-charges-v3.md), modules 17 à 20.
- [Validation du prototype 0.3](validation-0.3.md).
- [Feuille de route](roadmap.md).

## Périmètre consolidé
1. Tableau de bord ; 2. Collecte ; 3. Catalogue des sources ; 4. Carte ; 5. Fiches pays ; 6. Relations internationales ; 7. Analyse économique ; 8. Veille investissement ; 9. Dossiers ; 10. Assistant IA ; 11. Risques ; 12. Alertes ; 13. Chronologie ; 14. Bibliothèque ; 15. Rapports ; 16. Recherche ; 17. Veille à la demande ; 18. Analyse croisée ; 19. Analyse géopolitique ; 20. Prospective.

## Reprise depuis la version 0.3
Le prototype local dispose de la collecte RSS, SQLite, filtres, comparaison manuelle et fiches acteurs et scénarios. La revue est statique ; les tests d'exécution restent à effectuer. Aucune IA automatique ni application Android installable n'est livrée.

## Ordre des prochaines tâches
1. Tester localement démarrage, collecte RSS autorisée, persistance, comparaison et fiches ; noter résultats et anomalies.
2. Qualifier les sources : accès, droits, fréquence, provenance et disponibilité.
3. Préparer une migration explicite des données 0.2 vers 0.3 avec sauvegarde ; ne pas écraser les bases.
4. Concevoir la recherche à la demande avec résultats sourcés et limites de couverture.
5. Enrichir la comparaison et les relations documentées ; conserver validation humaine.
6. Développer la prospective avec hypothèses, indicateurs et historique.
7. Préparer PWA Android et tests mobiles ; application dédiée ultérieure.

## Critères de validation
- Chaque information conserve source, lien et date ; les faits sont séparés des hypothèses.
- Les divergences et données manquantes sont visibles.
- Les tests sont documentés avec résultat réel ; aucune fonctionnalité non testée n'est déclarée validée.
- Les contenus et accès respectent les droits des sources.
- Le serveur de démonstration reste local.

## Journal de reprise
27 décembre 2026 : référentiel consolidé et ordre de reprise documentés. Validation d'exécution et décisions techniques encore ouvertes.
