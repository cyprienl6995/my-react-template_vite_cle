# Tech Context

## Stack
React 19, TypeScript, Vite, Tailwind CSS v4, DaisyUI,
react-router-dom v7, Zustand, TanStack Query,
React Hook Form, Zod, Playwright.
Electron en option via vite-plugin-electron.

## Skills et règles
- Skills IA : `.agents/skills/` (index dans `skills-lock.json`)
- Skills de test : `playwright-cli`, `playwright-best-practices`, `webapp-testing`, `electron-best-practices`
- Règles Cline : `.clinerules/`

## Setup
- `npm install` puis `npm run dev` (serveur Vite + fenêtre Electron)
- `npm run dev:web` (serveur web seul, sans Electron)
- `npm run dev:electron` (alias de `npm run dev`)
- Tests E2E web : Playwright installé et configuré — `npm run test:e2e` (navigateurs via `npx playwright install`)
- Tests E2E Electron : `npm run test:e2e:electron` (module `_electron`, build `dist-electron/`) ; tout lancer avec `npm run test:e2e:all`

## Contraintes
- Toujours typer (pas de `any`)
- Pas de Vitest dans ce template
- `package.json` a `"type": "module"` : main Electron en ESM, preload en CJS (`preload.mjs`)
