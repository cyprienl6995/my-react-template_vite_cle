# Hooks React

- `useMemo` : uniquement pour des calculs coûteux, pas "au cas où"
- `useCallback` : uniquement si la fonction est passée à un composant mémoïsé
- Hook personnalisé : préfixe `use`, un fichier par hook dans `src/hooks/`
- Ne pas recréer de logique de `useEffect` sans vérifier les dépendances

<!-- .clinerules/hooks.md -->
Pour écrire ou refactorer des hooks, s'appuyer sur le skill
`vercel-react-best-practices` (`/vercel-react-best-practices`), en particulier les
règles `rerender-*` (dépendances d'effets, `memo`, derived state, `useDeferredValue`)
et `advanced-*` (`useLatest`, refs).
Pour un hook qui pilote des animations de transition de vue, utiliser aussi le skill
`vercel-react-view-transitions` (`/vercel-react-view-transitions`).
Ne pas répéter les règles ici.