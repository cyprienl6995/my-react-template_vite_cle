# Tests E2E (`tests/`)

Tests end-to-end avec Playwright. Un fichier `*.spec.ts` par domaine ou parcours.

## Deux suites

| Suite | Dossier | Config | Cible |
| --- | --- | --- | --- |
| Web | `tests/` | `playwright.config.ts` | Chromium, Firefox, WebKit (serveur Vite auto) |
| Electron | `tests/electron/` | `playwright.electron.config.ts` | Application de bureau (build `dist-electron/`) |

`home.spec.ts` est un test de fumée web. `electron/app.spec.ts` vérifie la fenêtre, l'IPC `ping` et les réglages de sécurité.

## Lancer les tests

| Script | Rôle |
| --- | --- |
| `npm run test:e2e` | Tests web (Chromium, Firefox, WebKit). |
| `npm run test:e2e:ui` | Mode UI Playwright. |
| `npm run test:e2e:headed` | Tests web avec navigateur visible. |
| `npm run test:e2e:report` | Ouvre le dernier rapport HTML. |
| `npm run test:e2e:electron` | Build Electron puis tests Electron. |
| `npm run test:e2e:all` | Tests web puis Electron. |

Le serveur de dev Vite démarre automatiquement pour le web. Les tests Electron tournent sur le build : `npm run test:e2e:electron` lance `npm run build:electron` avant les tests.

## Enregistrer un parcours

```bash
npx playwright codegen http://localhost:5173
```

## Conventions

- Sélectionner les éléments par rôle (`getByRole`) plutôt que par CSS.
- Un fichier `*.spec.ts` = un domaine ou un parcours utilisateur.
- Écrire les tests et les descriptions en français, comme le reste du projet.

Voir `.clinerules/testing.md` et `docs/technique/tests.md`.

