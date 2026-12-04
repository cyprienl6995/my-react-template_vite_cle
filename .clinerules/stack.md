# Règles du projet

## Stack
- React 19 + TypeScript + Vite
- Tailwind CSS v4 + DaisyUI (classes `btn`, `card`, `hero`, thèmes `bg-base-100`...)
- react-router-dom v7 (`BrowserRouter` sur le web, `HashRouter` sous Electron)
- Zustand (état global), TanStack Query (données serveur)
- React Hook Form + Zod (formulaires)
- Tests E2E uniquement avec Playwright (pas de Vitest)

## Conventions
- Composants fonctionnels, fichiers en PascalCase (`Home.tsx`), hooks en camelCase (`useUser.ts`)
- Structure : `src/pages/`, `src/components/`, `src/stores/`, `src/hooks/`, `src/lib/`
- Toujours typer les props et les retours de fonctions (pas de `any`)
- Ne jamais modifier les dépendances sans le demander

<!-- .clinerules/stack.md -->
Pour toute création de composant visuel, utiliser le skill
`frontend-design` (`/frontend-design`) plutôt que d'inventer des styles.
Pour auditer une UI (accessibilité, UX, bonnes pratiques), utiliser le skill
`web-design-guidelines` (`/web-design-guidelines`).
Pour l'optimisation React (perf, re-render, bundle, data fetching), utiliser le
skill `vercel-react-best-practices` (`/vercel-react-best-practices`).
Pour les animations de transition de vue, utiliser le skill
`vercel-react-view-transitions` (`/vercel-react-view-transitions`).
Pour un audit coût/perf d'un projet réellement déployé sur Vercel, utiliser le
skill `vercel-optimize` (`/vercel-optimize`) — inutile sans déploiement Vercel.
Pour l'intégration Electron (sécurité, IPC typé, packaging, tests), utiliser les
skills `electron` (`/electron`) et `electron-best-practices` (`/electron-best-practices`).