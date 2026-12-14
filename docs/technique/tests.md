# Tests E2E (technique)

Playwright pilote un navigateur réel et vérifie les parcours de l'application. Les tests vivent dans `tests/`, un fichier `*.spec.ts` par domaine.

## Dépendances

- `@playwright/test` (dev)
- Navigateurs Chromium, Firefox et WebKit (`npx playwright install`)

## Configuration

`playwright.config.ts` définit :

- `testDir: './tests'` : dossier des tests.
- `webServer` : lance `npm run dev:web` (serveur web seul, sans Electron) et attend `http://localhost:5173`. Le port est surchargeable par la variable `PORT`.
- `baseURL` : les tests naviguent avec des chemins relatifs (`page.goto('/')`).
- `projects` : un projet par moteur (`chromium`, `firefox`, `webkit`).
- `reporter: 'html'` : rapport HTML dans `playwright-report/`.
- `trace: 'on-first-retry'` : trace Playwright conservée au premier échec.
- `reuseExistingServer` : réutilise un serveur déjà lancé en local.

En CI (`process.env.CI`), la config ajoute 2 tentatives, réduit à un worker et interdit `test.only`.

## Scripts

| Script | Rôle |
| --- | --- |
| `npm run test:e2e` | Lance tous les tests. |
| `npm run test:e2e:ui` | Mode UI Playwright. |
| `npm run test:e2e:headed` | Navigateur visible. |
| `npm run test:e2e:report` | Ouvre le rapport HTML. |

Cibler un moteur : `npx playwright test --project=chromium`.

## Type-check

`tsconfig.e2e.json` couvre `tests/` et `playwright.config.ts`. `tsconfig.json` le référence, donc `npm run build` (`tsc -b`) type-check aussi les tests.

## Artefacts

`test-results/`, `playwright-report/` et `blob-report/` sont ignorés par Git (voir `.gitignore`).

## Tests Electron

Playwright pilote Electron via le module `_electron` (CDP). La suite vit dans `tests/electron/` et utilise `playwright.electron.config.ts`.

- Pas de `webServer` : l'app est lancée par `_electron.launch()` dans `tests/electron/electron-helpers.ts`, avec `args: ['.']` qui résout le champ `main` de `package.json` (`dist-electron/main.js`).
- Electron embarque son Chromium : aucun navigateur Playwright à télécharger pour ces tests.
- Les tests tournent sur le build. `npm run test:e2e:electron` lance `npm run build:electron` avant les tests.
- `app.evaluate()` exécute du code dans le process main (inspection des fenêtres, préférences de sécurité). `page` (le renderer) sert aux assertions DOM et à l'IPC.

La suite web ignore `tests/electron/` (`testIgnore` dans `playwright.config.ts`).

## Installation sur une machine neuve

```bash
npx playwright install
```

Installe les navigateurs et `ffmpeg`. Pour n'installer que les dépendances système, voir la documentation Playwright.

## Conventions

- Sélectionner les éléments par rôle (`getByRole`) plutôt que par CSS.
- Écrire les tests et les descriptions en français.
- Après un changement de fonctionnalité : lancer les tests concernés et corriger les échecs.

Voir `tests/README.md` et `.clinerules/testing.md`. Pour aller plus loin (Page Object
Model, visual regression, a11y, CI), voir les skills `playwright-best-practices`
(`/playwright-best-practices`) et `playwright-cli` (`/playwright-cli`).
