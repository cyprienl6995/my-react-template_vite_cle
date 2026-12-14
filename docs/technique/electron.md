# Intégration Electron (technique)

## Dépendances

- `electron` (dev)
- `vite-plugin-electron` (dev)

## Switch web ou Electron

`vite.config.ts` active le plugin selon le mode Vite. `npm run dev` et `npm run dev:electron` passent `--mode electron`, ce qui marche sur toutes les plateformes : le plugin lance alors Electron automatiquement (le serveur Vite reste disponible sur `http://localhost:5173`). `npm run dev:web` garde un serveur web seul (sans Electron). `ELECTRON=true vite` reste accepté sur Unix.

`electron()` renvoie une `Promise<Plugin[]>`, la config est donc `async` et attend la promesse.

## Fichiers

- `electron/main.ts` : process principal. Crée la `BrowserWindow`, charge l'URL de dev ou `dist/index.html`, gère l'IPC `ping`.
- `electron/preload.ts` : expose `window.electronAPI` via `contextBridge`.
- `electron/electron-env.d.ts` : types de l'environnement Electron.

## Formats de build

`package.json` définit `"type": "module"` :

| Cible | Format | Fichier |
| --- | --- | --- |
| Process principal | ESM | `dist-electron/main.js` |
| Preload | CJS | `dist-electron/preload.mjs` |
| Renderer | - | `dist/index.html` |

Le main est en ESM, donc `__dirname` est reconstruit depuis `import.meta.url`.

## Chargement du renderer

En dev, le plugin injecte `VITE_DEV_SERVER_URL`. En production, `main.ts` charge `dist/index.html` avec `loadFile`. Le plugin force `base: "./"` au build pour que les assets se résolvent en `file://`.

## Routing

`BrowserRouter` ne résout pas les routes en `file://`. `src/App.tsx` utilise `HashRouter` quand `navigator.userAgent` contient `Electron`, et `BrowserRouter` sinon.

## TypeScript

`tsconfig.node.json` inclut le dossier `electron` pour typer le main et le preload.
