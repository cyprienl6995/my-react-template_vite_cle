import {
  _electron as electron,
  type ElectronApplication,
  type Page,
} from '@playwright/test'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

// `tests/electron/` -> racine du projet (là où se trouve `package.json`).
const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
  '..',
)

/**
 * Lance l'application Electron sur le build (`dist-electron/main.js`) et
 * renvoie la première fenêtre. Prérequis : `npm run build:electron`.
 */
export async function launchElectron(): Promise<{
  app: ElectronApplication
  page: Page
}> {
  const app = await electron.launch({
    args: [projectRoot],
    env: { ...process.env, NODE_ENV: 'test' },
  })

  const page = await app.firstWindow()
  await page.waitForLoadState('domcontentloaded')

  return { app, page }
}
