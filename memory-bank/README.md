# Memory Bank (`memory-bank/`)

Mémoire persistante du projet. Cline lit **tous** ces fichiers au début de chaque
session pour retrouver le contexte.

## Fichiers

| Fichier | Contenu |
| --- | --- |
| `projectbrief.md` | Document fondateur : besoins et objectifs |
| `productContext.md` | Pourquoi le projet existe (FONCTIONNEL) |
| `activeContext.md` | Focus actuel, changements récents, prochaines étapes |
| `systemPatterns.md` | Architecture, décisions techniques (TECHNIQUE) |
| `techContext.md` | Stack, setup, contraintes (TECHNIQUE) |
| `progress.md` | Avancement, ce qui reste, problèmes connus |

## Mise à jour

- Après chaque changement significatif.
- Sur « update memory bank » : relire et corriger tous les fichiers.
- Ne jamais mélanger fonctionnel et technique dans un même fichier.

Voir `.clinerules/memory-bank.md`.
