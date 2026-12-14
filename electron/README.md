# Electron (`electron/`)

Code du mode application de bureau. Le renderer React reste dans `src/` : ce dossier
ne contient que le process principal et le preload.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `main.ts` | Process principal (ESM). Crée la `BrowserWindow`, charge le renderer, enregistre les handlers IPC. |
| `preload.ts` | Pont sécurisé : expose `window.electronAPI` via `contextBridge`. |
| `electron-env.d.ts` | Types de l'environnement Electron. |

## Cycle de vie

- **Dev** : `npm run dev` (ou `npm run dev:electron`) → le plugin injecte `VITE_DEV_SERVER_URL` et lance Electron automatiquement ; `main.ts` charge l'URL Vite et ouvre les DevTools.
- **Prod** : `npm run build:electron` → `main.ts` charge `dist/index.html` via `loadFile`.

## IPC

- Côté main : `ipcMain.handle('canal', ...)`.
- Côté preload : `ipcRenderer.invoke('canal')`, exposé par une fonction typée.
- Côté renderer : `window.electronAPI.maFonction()`.
- Exemple fourni : le canal `ping` renvoie `pong`.

## Sécurité

Garder `contextIsolation` et `sandbox` activés, `nodeIntegration` désactivé.
Pour aller plus loin (IPC typé, CSP, packaging, signature), voir le skill
`electron-best-practices` (`/electron-best-practices`) et `docs/technique/electron.md`.

## Build

Le process principal est buildé en **ESM** (`dist-electron/main.js`) et le preload en
**CJS** (`dist-electron/preload.mjs`), car `package.json` définit `"type": "module"`.
En ESM, `__dirname` est reconstruit depuis `import.meta.url`.
