# Code source React (`src/`)

## Organisation

| Dossier | Contenu |
| --- | --- |
| `pages/` | Pages routées (`Home.tsx`). Une page = une route dans `App.tsx`. |
| `components/` | Composants réutilisables (DaisyUI). Fichiers en PascalCase. |
| `stores/` | Stores Zustand, un par domaine (`useUserStore.ts`). |
| `hooks/` | Hooks personnalisés, préfixe `use`, un fichier par hook. |
| `lib/` | Utilitaires et configuration (ex. QueryClient, router). |
| `assets/` | Images et médias importés par le code. |

## Points d'entrée

- `main.tsx` : monte React dans `#root`.
- `App.tsx` : définit les routes et choisit le router (`BrowserRouter` web /
  `HashRouter` Electron).

## Conventions

- Composants fonctionnels, fichiers en PascalCase (`Home.tsx`), hooks en camelCase (`useUser.ts`).
- Toujours typer les props et les retours (pas de `any`).
- État local → `useState` ; état partagé → Zustand ; données serveur → TanStack Query.
- Formulaires → React Hook Form + Zod.

Voir `.clinerules/stack.md`, `.clinerules/state.md` et `.clinerules/hooks.md`.
