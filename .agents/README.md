# Skills IA (`.agents/skills/`)

Ce dossier contient les **skills** : des guides que Cline charge à la demande pour
coder, tester et documenter selon les bonnes pratiques.

## Fonctionnement

- Un dossier par skill, chacun avec un `SKILL.md` (frontmatter `name` + `description`).
- Cline active un skill via sa commande (`/nom-du-skill`) ou automatiquement selon la tâche.
- Les skills sont référencés depuis `.clinerules/` (dernier bloc de chaque règle).
- `skills-lock.json` (à la racine) trace la source GitHub et la version de chaque skill.

## Skills disponibles

| Skill | Commande | Domaine |
| --- | --- | --- |
| `electron` | `/electron` | API et patterns Electron (IPC, BrowserWindow, menus, packaging) |
| `electron-best-practices` | `/electron-best-practices` | Electron + React sécurisé, packaging, tests |
| `frontend-design` | `/frontend-design` | Direction visuelle / UI |
| `web-design-guidelines` | `/web-design-guidelines` | Audit UI (accessibilité, UX) |
| `vercel-react-best-practices` | `/vercel-react-best-practices` | Performance React |
| `vercel-react-view-transitions` | `/vercel-react-view-transitions` | Animations de transition de vue |
| `vercel-optimize` | `/vercel-optimize` | Audit coût/perf Vercel |
| `playwright-cli` | `/playwright-cli` | Automatiser un vrai navigateur depuis le terminal |
| `playwright-best-practices` | `/playwright-best-practices` | Bonnes pratiques Playwright (E2E, POM, a11y, visual, CI) |
| `webapp-testing` | `/webapp-testing` | Tests E2E web (Playwright) |
| `writing-guidelines` | `/writing-guidelines` | Rédaction de documentation |

## Ajouter un skill

1. Copier le dossier du skill dans `.agents/skills/<nom>/`.
2. Ajouter son entrée dans `skills-lock.json`.
3. Le référencer dans la règle `.clinerules/` concernée.

Voir le `README.md` racine (section « Les skills ») pour le détail de l'usage.
