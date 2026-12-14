import { defineConfig, devices } from '@playwright/test'

/**
 * Configuration Playwright (tests E2E).
 * Le serveur de dev Vite est lancé automatiquement (voir `webServer`).
 * Surcharge possible par variable d'environnement : `PORT`, `CI`.
 */
const PORT = Number(process.env.PORT ?? 5173)
const baseURL = `http://localhost:${PORT}`

export default defineConfig({
  testDir: './tests',
  // Les tests Electron vivent dans `tests/electron/` et ont leur propre config
  // (`playwright.electron.config.ts`) : on les exclut de la suite web.
  testIgnore: '**/electron/**',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL,
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
  webServer: {
    command: 'npm run dev:web',
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
})
