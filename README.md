# react-vite-ai

Template de démarrage **React 19 + TypeScript + Vite**, prêt pour le **web** et le
**desktop (Electron)**. Il embarque une stack moderne, des règles pour Cline
(`.clinerules/`) et une bibliothèque de **skills** que l'IA utilise pour coder,
tester et documenter.

## Sommaire

- [Ce que fournit le template](#ce-que-fournit-le-template)
- [Prérequis](#prérequis)
- [Démarrage rapide](#démarrage-rapide)
- [Scripts](#scripts)
- [Structure du projet](#structure-du-projet)
- [Les skills : où ils sont et ce que l'IA sait faire](#les-skills--où-ils-sont-et-ce-que-lia-sait-faire)
- [Règles Cline](#règles-cline)
- [Documentation](#documentation)
- [Passer l'application en 100 % Electron](#passer-lapplication-en-100--electron)
- [Tests](#tests)

## Ce que fournit le template

- React 19 et TypeScript
- Vite 8 avec HMR
- Tailwind CSS v4 et DaisyUI
- react-router-dom v7 (`BrowserRouter` sur le web, `HashRouter` sous Electron)
- Zustand (état global) et TanStack Query (données serveur)
- React Hook Form et Zod (formulaires)
- Electron (mode bureau) via `vite-plugin-electron`
- 11 skills IA dans `.agents/skills/`
- Documentation fonctionnelle + technique et une Memory Bank

## Prérequis

- Node.js 20+ et npm

## Démarrage rapide

```bash
npm install
npm run dev        # web (http://localhost:5173) + fenêtre Electron
```

Serveur web seul (sans Electron) :

```bash
npm run dev:web
```

## Scripts

| Script | Rôle |
| --- | --- |
| `npm run dev` | Dev complet : serveur Vite (HMR) **+ fenêtre Electron** |
| `npm run dev:web` | Serveur de dev web seul (Vite, HMR, sans Electron) |
| `npm run build` | Build web de production (`dist/`) |
| `npm run preview` | Prévisualise le build web |
| `npm run dev:electron` | Alias de `npm run dev` (mode Electron) |
| `npm run build:electron` | Build Electron (`dist/` + `dist-electron/`) |
| `npm run start:electron` | Lance le build Electron |
| `npm run lint` | Analyse ESLint |
| `npm run test:e2e` | Tests E2E Playwright (Chromium, Firefox, WebKit) |
| `npm run test:e2e:ui` | Mode UI Playwright |
| `npm run test:e2e:headed` | Tests avec navigateur visible |
| `npm run test:e2e:report` | Ouvre le rapport HTML |
| `npm run test:e2e:electron` | Tests E2E Electron (build puis app de bureau) |
| `npm run test:e2e:all` | Tests E2E web puis Electron |

## Structure du projet

```text
.
├─ electron/            Process principal + preload      → electron/README.md
├─ src/                 Code React                        → src/README.md
│  ├─ pages/            Pages routées
│  ├─ components/       Composants réutilisables (DaisyUI)
│  ├─ stores/           Stores Zustand (un par domaine)
│  ├─ hooks/            Hooks personnalisés (useXxx)
│  └─ lib/              Utilitaires et configuration
├─ public/              Assets statiques servis tels quels
├─ tests/               Tests E2E Playwright              → tests/README.md
├─ .agents/skills/      Skills IA                         → .agents/README.md
├─ .clinerules/         Règles Cline                      → .clinerules/README.md
├─ docs/                Documentation fonctionnelle + technique → docs/README.md
├─ memory-bank/         Contexte projet pour l'IA         → memory-bank/README.md
├─ vite.config.ts       Config Vite + switch Electron
├─ playwright.config.ts Config Playwright (tests E2E)
└─ package.json
```

Chaque dossier clé contient son propre `README.md`.


## Les skills : où ils sont et ce que l'IA sait faire

Les **skills** sont des guides que Cline charge à la demande. Ils vivent dans
`.agents/skills/` (un dossier par skill, chacun avec un `SKILL.md`). Le fichier
`skills-lock.json` (racine) trace leur source GitHub et leur version.

| Skill | Commande | Ce que l'IA peut faire |
| --- | --- | --- |
| `electron` | `/electron` | Architecture Electron, IPC, BrowserWindow, menus, packaging, sécurité |
| `electron-best-practices` | `/electron-best-practices` | Electron + React sécurisé : IPC typé, `contextBridge`, CSP, packaging et signature, tests Playwright `_electron`, multi-fenêtres |
| `frontend-design` | `/frontend-design` | Concevoir une UI distinctive (palette, typo, mise en page) |
| `web-design-guidelines` | `/web-design-guidelines` | Auditer une UI (accessibilité, UX, bonnes pratiques) |
| `vercel-react-best-practices` | `/vercel-react-best-practices` | Optimiser React (perf, re-renders, bundle, data fetching) |
| `vercel-react-view-transitions` | `/vercel-react-view-transitions` | Animer les transitions de vue |
| `vercel-optimize` | `/vercel-optimize` | Auditer coût/perf d'un projet déployé sur Vercel |
| `playwright-cli` | `/playwright-cli` | Automatiser un vrai navigateur depuis le terminal (navigation, formulaires, screenshots, snapshots, run/debug de suites) |
| `playwright-best-practices` | `/playwright-best-practices` | Bonnes pratiques Playwright (E2E, component, API, visual regression, a11y, Page Object Model, CI) |
| `webapp-testing` | `/webapp-testing` | Tester l'application web avec Playwright |
| `writing-guidelines` | `/writing-guidelines` | Rédiger ou relire la documentation (voix, ton, format `file:line`) |

### Comment Cline les utilise

1. Au début d'une tâche, Cline lit `.clinerules/` puis `memory-bank/`.
2. Selon le contexte, il active le skill adapté (ex. Electron → `/electron-best-practices`).
3. Chaque règle `.clinerules/*.md` pointe vers le(s) skill(s) à utiliser (dernier bloc du fichier).
4. Résultat : l'IA applique automatiquement les bonnes pratiques au lieu d'improviser.

Pour ajouter un skill : copier son dossier dans `.agents/skills/`, l'inscrire dans
`skills-lock.json`, puis le référencer dans la règle `.clinerules/` concernée.

## Règles Cline

`.clinerules/` contient les conventions que Cline suit à chaque tâche :

| Fichier | Sujet |
| --- | --- |
| `stack.md` | Stack et conventions de code |
| `state.md` | État (Zustand / TanStack Query) |
| `hooks.md` | Règles sur les hooks React |
| `electron.md` | Intégration Electron (sécurité, IPC, routing) |
| `testing.md` | Tests E2E Playwright |
| `docs.md` | Organisation de la documentation |
| `memory-bank.md` | Utilisation de la Memory Bank |

## Documentation

- `docs/fonctionnel/` : QUOI / POURQUOI (utilisateurs, PO).
- `docs/technique/` : COMMENT (développeurs). Guide développeur : `docs/technique/README.md`.
- `memory-bank/` : contexte projet, lu par l'IA à chaque session.

## Passer l'application en 100 % Electron

Par défaut, le template est double (web + Electron). Pour un usage **desktop uniquement** :

1. `package.json` — `dev` lance déjà Electron ; faire pointer le build par défaut sur Electron :
   - `"build": "tsc -b && vite build --mode electron"`
   (garder `start:electron` pour lancer le build)
2. `vite.config.ts` — toujours activer le plugin Electron (retirer la condition `isElectronMode`).
3. `src/App.tsx` — forcer `HashRouter` (supprimer la bascule sur `navigator.userAgent`).
4. `electron/main.ts` — rien à changer : en prod, `loadFile(dist/index.html)` est déjà utilisé.
5. Nettoyer les scripts web (`preview`) et adapter ce README.

Pour l'empaquetage d'une version distribuable (signature, installeurs), voir le skill
`electron-best-practices` (`/electron-best-practices`).

## Tests

Les tests end-to-end utilisent Playwright (`tests/`) :

- **web** : Chromium, Firefox et WebKit (`npm run test:e2e`) ;
- **Electron** : l'application de bureau buildée (`npm run test:e2e:electron`).

```bash
npx playwright install   # une seule fois par machine (navigateurs web)
npm run test:e2e
npm run test:e2e:electron
```

Le serveur de dev Vite démarre automatiquement pour le web. Voir `tests/README.md`,
`docs/technique/tests.md` et `.clinerules/testing.md`.
