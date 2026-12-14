# Active Context

## Focus actuel
Playwright installé et configuré pour le web **et** Electron : les tests E2E sont prêts à tourner.

## Changements récents
- `npm run dev` lance le serveur Vite **et** Electron (`vite --mode electron`) ; `npm run dev:web` (web seul) ajouté ; `playwright.config.ts` (webServer) pointe sur `dev:web`
- Playwright web : `playwright.config.ts`, dossier `tests/` (test de fumée), scripts npm `test:e2e*`
- Playwright Electron : `playwright.electron.config.ts`, `tests/electron/` (fenêtre, IPC `ping`, sécurité), scripts `test:e2e:electron` et `test:e2e:all`
- `tsconfig.e2e.json` (module `esnext`, résolution `bundler`, lib DOM) couvre `tests/` et les deux configs Playwright
- Navigateurs Chromium/Firefox/WebKit + `ffmpeg` installés
- `.gitignore` et `eslint.config.js` : artefacts Playwright (`test-results/`, `playwright-report/`, `blob-report/`)
- `.clinerules/testing.md` : Playwright annoncé comme installé (web + Electron)
- Skills de test ajoutés : `playwright-cli` et `playwright-best-practices` (+ `webapp-testing` confirmé), référencés dans `.clinerules/testing.md`
- Mode Electron cross-platform (`--mode electron`) : `vite.config.ts`, scripts npm, champ `main`
- `HashRouter` sous Electron / `BrowserRouter` sur le web (`src/App.tsx`)
- 11 skills dans `.agents/skills/`
- Nettoyage template : suppression de `Demo.tsx`, assets inutilisés, `App.css`, `dist*`
- README racine + un README par dossier clé
- Guide développeur technique : `docs/technique/README.md` (pages, stores, constantes, hooks, `lib/`, tests)

## Prochaines étapes
- Publier le template sur GitHub (usage via degit)

## Décisions actives
- Tests E2E uniquement via Playwright (pas de Vitest)
- Skills consommés depuis `.agents/skills/` (voir `skills-lock.json`)