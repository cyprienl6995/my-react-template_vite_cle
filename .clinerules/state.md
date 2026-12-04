# Gestion de l'état

- État local d'un composant → `useState`
- État partagé entre plusieurs composants → Zustand (`src/stores/`)
- Données venant d'une API → TanStack Query (`useQuery`, `useMutation`), jamais dans Zustand
- Un store Zustand = un domaine (ex: `useAuthStore`, `useCartStore`), jamais un store géant

<!-- .clinerules/state.md -->
Pour les patterns de data fetching (TanStack Query) et l'optimisation des
re-renders, s'appuyer sur le skill `vercel-react-best-practices`
(`/vercel-react-best-practices`) — catégories `client-*` et `rerender-*`.
Ne pas répéter les règles ici.