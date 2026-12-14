# Guide développeur (technique)

Ce guide explique comment étendre le template : créer une page, un store, des constantes, un hook, utiliser `lib/` et écrire des tests. Chaque section part du code existant.

## Où mettre quoi

| Besoin | Dossier | Exemple |
| --- | --- | --- |
| Page routée | `src/pages/` | `Home.tsx` |
| Composant réutilisable | `src/components/` | `CartBadge.tsx` |
| État partagé | `src/stores/` | `useUserStore.ts` |
| Hook personnalisé | `src/hooks/` | `useCartCount.ts` |
| Utilitaire, config, constantes | `src/lib/` | `constants.ts`, `queryClient.ts` |
| Test web | `tests/` | `home.spec.ts` |
| Test Electron | `tests/electron/` | `app.spec.ts` |

Règles détaillées : `.clinerules/stack.md`, `state.md`, `hooks.md` et `testing.md`.

## Créer et connecter une page

1. Crée le fichier dans `src/pages/`, en PascalCase, avec un export par défaut.

```tsx
// src/pages/About.tsx
export default function About() {
  return (
    <div className="hero min-h-screen bg-base-200">
      <div className="hero-content text-center">
        <h1 className="text-5xl font-bold">À propos</h1>
      </div>
    </div>
  )
}
```

2. Déclare la route dans `src/App.tsx`.

```tsx
import Home from './pages/Home'
import About from './pages/About'

const routes = (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
  </Routes>
)
```

`App.tsx` monte les routes dans `BrowserRouter` (web) ou `HashRouter` (Electron). La page marche dans les deux modes sans code supplémentaire.

3. Vérifie la navigation.

```bash
npm run dev        # web (http://localhost:5173/about) + fenêtre Electron
npm run dev:web    # serveur web seul
```

## Créer un store Zustand

Un store couvre un seul domaine. Utilise Zustand pour l'état partagé, pas pour les données serveur.

```ts
// src/stores/useCartStore.ts
import { create } from 'zustand'

interface CartItem {
  id: string
  quantity: number
}

interface CartState {
  items: CartItem[]
  addItem: (item: CartItem) => void
  clear: () => void
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  addItem: (item) => set((state) => ({ items: [...state.items, item] })),
  clear: () => set({ items: [] }),
}))
```

Consomme le store avec un sélecteur pour limiter les re-renders :

```tsx
const items = useCartStore((state) => state.items)
const addItem = useCartStore((state) => state.addItem)
```

Règle : une donnée venant d'une API va dans TanStack Query (`useQuery`, `useMutation`), jamais dans Zustand.

## Créer des constantes

Range les constantes dans `src/lib/constants.ts`. Utilise `as const` pour garder des types littéraux.

```ts
// src/lib/constants.ts
export const APP_NAME = 'react-vite-ai'
export const CART_MAX_ITEMS = 20

export const ROUTES = {
  home: '/',
  about: '/about',
} as const

export type RouteKey = keyof typeof ROUTES
```

Un store lit une constante :

```ts
import { CART_MAX_ITEMS } from '../lib/constants'

addItem: (item) =>
  set((state) => ({
    items:
      state.items.length >= CART_MAX_ITEMS
        ? state.items
        : [...state.items, item],
  })),
```

## Créer un hook et l'utiliser

Un hook personnalisé porte le préfixe `use`, vit dans `src/hooks/` (un fichier par hook) et retourne un type explicite.

```ts
// src/hooks/useCartCount.ts
import { useCartStore } from '../stores/useCartStore'

export function useCartCount(): number {
  return useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0),
  )
}
```

Appelle le hook au niveau supérieur du composant, jamais dans une condition ou une boucle.

```tsx
// src/components/CartBadge.tsx
import { useCartCount } from '../hooks/useCartCount'

export default function CartBadge() {
  const count = useCartCount()
  return <span className="badge badge-primary">{count}</span>
}
```

Rappels : `useMemo` seulement pour un calcul coûteux, `useCallback` seulement si la fonction est passée à un composant mémoïsé.

## À quoi sert lib/

`src/lib/` regroupe les utilitaires et la configuration, sans JSX.

- `constants.ts` : constantes partagées.
- `queryClient.ts` : client TanStack Query.
- `format.ts` : fonctions pures (dates, nombres, texte).

Exemple de client TanStack Query :

```ts
// src/lib/queryClient.ts
import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1 },
  },
})
```

Branche-le une fois dans `src/main.tsx` :

```tsx
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from './lib/queryClient'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
)
```

Un hook lit alors les données serveur avec `useQuery` :

```ts
// src/hooks/useUser.ts
import { useQuery } from '@tanstack/react-query'

interface User {
  id: string
  name: string
}

async function fetchUser(id: string): Promise<User> {
  const response = await fetch(`/api/users/${id}`)
  if (!response.ok) throw new Error('Échec du chargement')
  return response.json() as Promise<User>
}

export function useUser(id: string) {
  return useQuery({
    queryKey: ['user', id],
    queryFn: () => fetchUser(id),
  })
}
```

Note : `queryClient` et `useUser` sont des exemples. Le template ne les branche pas encore.

## Créer et automatiser des tests

Tous les tests sont E2E avec Playwright. Deux suites existent : web (`tests/`) et Electron (`tests/electron/`).

### Test web (Chromium, Firefox, WebKit)

Crée `tests/<domaine>.spec.ts`. Le serveur Vite démarre automatiquement.

```ts
// tests/about.spec.ts
import { test, expect } from '@playwright/test'

test("la page À propos s'affiche", async ({ page }) => {
  await page.goto('/about')
  await expect(page.getByRole('heading', { name: 'À propos' })).toBeVisible()
})
```

Le même test tourne sur les trois moteurs. Pour cibler un navigateur :

```bash
npx playwright test --project=firefox
```

### Test Electron

Réutilise `launchElectron()` de `tests/electron/electron-helpers.ts`. La config Electron n'a pas de `webServer` : elle lance l'app buildée (`dist-electron/`).

```ts
// tests/electron/navigation.spec.ts
import { test, expect } from '@playwright/test'
import { launchElectron } from './electron-helpers'

test('ouvre la fenêtre et affiche la page', async () => {
  const { app, page } = await launchElectron()
  try {
    await expect(
      page.getByRole('heading', { name: 'React + Vite + AI' }),
    ).toBeVisible()
  } finally {
    await app.close()
  }
})
```

### Lancer et automatiser

| Commande | Effet |
| --- | --- |
| `npm run test:e2e` | Tests web (3 navigateurs). |
| `npx playwright test --project=webkit` | Un seul navigateur. |
| `npm run test:e2e:electron` | Build Electron puis tests Electron. |
| `npm run test:e2e:all` | Tests web puis Electron. |
| `npm run test:e2e:ui` | Mode UI (exploration, exécution ciblée). |
| `npx playwright codegen http://localhost:5173` | Enregistre un parcours web. |

En CI, `CI=true` ajoute 2 tentatives, réduit à un worker et interdit `test.only`. Sur Linux, Electron demande un serveur d'affichage (`xvfb-run`). Détails : `docs/technique/tests.md`.

Pour aller plus loin (Page Object Model, a11y, visual regression, CI), active les skills `playwright-best-practices` (`/playwright-best-practices`) et `playwright-cli` (`/playwright-cli`).

## Règles et skills

- `.clinerules/` : conventions lues par Cline à chaque tâche.
- UI : `/frontend-design`, `/web-design-guidelines`.
- React : `/vercel-react-best-practices`, `/vercel-react-view-transitions`.
- Tests : `/playwright-best-practices`, `/playwright-cli`, `/webapp-testing`.
- Electron : `/electron`, `/electron-best-practices`.
- Documentation : `/writing-guidelines`.

