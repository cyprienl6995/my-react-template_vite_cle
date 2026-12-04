# Règles Cline (`.clinerules/`)

Ces fichiers sont lus par Cline **au début de chaque tâche**. Ils décrivent les
conventions du projet et pointent vers les skills à utiliser.

## Fichiers

| Fichier | Sujet |
| --- | --- |
| `stack.md` | Stack et conventions de code |
| `state.md` | Gestion de l'état (Zustand / TanStack Query) |
| `hooks.md` | Règles sur les hooks React |
| `electron.md` | Intégration Electron (sécurité, IPC, routing) |
| `testing.md` | Tests E2E Playwright |
| `docs.md` | Organisation de la documentation |
| `memory-bank.md` | Utilisation de la Memory Bank |

## Convention des skills

Chaque règle se termine par un bloc `<!-- .clinerules/<fichier>.md -->` qui indique
le(s) skill(s) à activer (ex. `electron.md` → `/electron` et `/electron-best-practices`).
Ne pas dupliquer ici les détails contenus dans les skills.

## Mise à jour

- Nouvelle convention → créer ou éditer le fichier concerné.
- Nouveau skill → l'ajouter au bloc de skill de la règle correspondante.
