# System Patterns

## Architecture
- `src/pages/` : composants de pages (routés)
- `src/components/` : composants réutilisables (DaisyUI)
- `src/stores/` : stores Zustand (un par domaine)
- `src/hooks/` : hooks personnalisés (`useXxx`)
- `src/lib/` : utilitaires et configuration (QueryClient, router)
- `electron/` : process principal (`main.ts`) et preload (`preload.ts`)
- `.clinerules/` : règles Cline ; chaque règle référence le(s) skill(s) adapté(s)
- `.agents/skills/` : skills IA chargés à la demande

## Patterns
- Données serveur → TanStack Query ; état UI global → Zustand
- Formulaires → React Hook Form + Zod
- Tests E2E → Playwright (`tests/`, config `playwright.config.ts`, 3 navigateurs, serveur Vite auto)
- Electron activé par `--mode electron` dans `vite.config.ts` (config `async`)
- Renderer : `HashRouter` sous Electron (`file://`), `BrowserRouter` sur le web
- IPC renderer → main via `contextBridge` (`window.electronAPI`)
- Chaque dossier clé possède son propre `README.md`
