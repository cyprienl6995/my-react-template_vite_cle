# Tests

- Tous les tests sont E2E avec Playwright (dossier `tests/`). Pas de Vitest dans ce template.
- Playwright est installé et configuré (`playwright.config.ts`, navigateurs Chromium/Firefox/WebKit). Sur une machine neuve : `npx playwright install`.
- Lancer les tests web : `npm run test:e2e` (ou `npx playwright test`).
- Lancer les tests Electron : `npm run test:e2e:electron` (build puis `playwright.electron.config.ts`, dossier `tests/electron/`). Tout lancer : `npm run test:e2e:all`.
- Enregistrer un parcours web : `npx playwright codegen http://localhost:5173`
- Après chaque modification de fonctionnalité : lancer les tests concernés et corriger les échecs.

<!-- .clinerules/testing.md -->
Pour automatiser un vrai navigateur depuis le terminal (navigation, formulaires,
screenshots, snapshots, run et debug de suites), activer le skill `playwright-cli`
(`/playwright-cli`).
Pour écrire, structurer et fiabiliser les tests Playwright (E2E, component, API,
visual regression, a11y, Page Object Model, CI, Electron), s'appuyer sur le skill
`playwright-best-practices` (`/playwright-best-practices`).
Pour les tests end-to-end web avec scripts Python Playwright et le helper
`with_server.py` (qui démarre le serveur tout seul), activer le skill `webapp-testing`
(`/webapp-testing`).
Pour tester l'application Electron (module `_electron`, IPC, fenêtres), s'appuyer sur
le skill `electron-best-practices` (`/electron-best-practices`) — section Testing
(`references/testing/playwright-e2e.md`).
Ne pas répéter les détails ici.