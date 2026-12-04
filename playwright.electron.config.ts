import { defineConfig } from '@playwright/test'

/**
 * Configuration Playwright pour l'application Electron.
 * Electron embarque son propre Chromium : aucun navigateur à télécharger,
 * aucun `webServer` (l'app est lancée par `_electron.launch()` dans les tests).
 * Les tests tournent sur le build : lancer `npm run build:electron` avant.
 */
export default defineConfig({
  testDir: './tests/electron',
  timeout: 30_000,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },
  projects: [{ name: 'electron', testMatch: '**/*.spec.ts' }],
})
