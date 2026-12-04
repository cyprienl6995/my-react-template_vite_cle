# Cline's Memory Bank

Ma mémoire est réinitialisée entre chaque session. Je dois lire TOUS les fichiers
de `memory-bank/` au début de CHAQUE tâche — ce n'est pas optionnel.

## Fichiers obligatoires (dans `memory-bank/`)

1. `projectbrief.md` — document fondateur : besoins et objectifs du projet
2. `productContext.md` — pourquoi le projet existe, problèmes résolus, objectifs UX (FONCTIONNEL)
3. `activeContext.md` — focus actuel, changements récents, prochaines étapes (le plus fréquent)
4. `systemPatterns.md` — architecture, décisions techniques, patterns, relations entre composants (TECHNIQUE)
5. `techContext.md` — stack, setup, contraintes, dépendances (TECHNIQUE)
6. `progress.md` — ce qui marche, ce qui reste, statut, problèmes connus

## Règles de mise à jour

- Mettre à jour après chaque changement significatif
- Sur "update memory bank" : relire et corriger TOUS les fichiers
- Ne jamais mélanger doc fonctionnelle et doc technique dans le même fichier

<!-- .clinerules/memory-bank.md -->
Pour la clarté de rédaction des fichiers de `memory-bank/`, le skill
`writing-guidelines` (`/writing-guidelines`) sert de référence de style.