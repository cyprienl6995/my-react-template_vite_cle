# Electron

- Mode Electron activé via `--mode electron` (`npm run dev` lance le serveur web **et** Electron, alias `npm run dev:electron` ; `npm run build:electron`), cross-platform. Web seul : `npm run dev:web`. Le fallback Unix `ELECTRON=true vite` reste accepté. Voir `vite.config.ts`.
- Ne jamais accéder à Node/Electron directement dans le renderer : tout passe par `contextBridge` (`electron/preload.ts` → `window.electronAPI`).
- Sécurité : garder `contextIsolation` et `sandbox` activés, `nodeIntegration` désactivé, CSP stricte (`'self'`).
- IPC : privilégier le pattern `invoke`/`handle` (requête/réponse). Valider les arguments reçus du renderer. Renvoyer un type résultat `{ success, data, error }` pour ne pas perdre le contexte d'erreur.
- Renderer : `HashRouter` sous Electron (`file://`), `BrowserRouter` sur le web (voir `src/App.tsx`).
- Toute API exposée doit être testée aussi en mode web (`window.electronAPI` est optionnel).

<!-- .clinerules/electron.md -->
Pour écrire ou refactorer du code Electron, s'appuyer sur le skill
`electron` (`/electron`) : architecture (main / renderer / preload), IPC,
`BrowserWindow`, menus, packaging, sécurité.
Pour une application Electron + React en production, s'appuyer sur le skill
`electron-best-practices` (`/electron-best-practices`) : IPC typé, `contextBridge`,
CSP, packaging et signature (Electron Forge / electron-builder), tests Playwright
`_electron`, multi-fenêtres.
Ne pas répéter les règles ici.