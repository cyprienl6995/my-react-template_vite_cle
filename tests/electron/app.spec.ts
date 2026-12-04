import { test, expect } from '@playwright/test'
import { launchElectron } from './electron-helpers'

// Tests de fumée de l'application Electron : fenêtre, renderer et IPC.
test.describe('Application Electron', () => {
  test('affiche la page d’accueil dans la fenêtre', async () => {
    const { app, page } = await launchElectron()
    try {
      expect(await page.title()).toBe('react-vite-ai')
      await expect(
        page.getByRole('heading', { name: 'React + Vite + AI' }),
      ).toBeVisible()
      await expect(
        page.getByRole('button', { name: 'Commencer' }),
      ).toBeVisible()
    } finally {
      await app.close()
    }
  })

  test('répond au canal IPC `ping`', async () => {
    const { app, page } = await launchElectron()
    try {
      // `window.electronAPI` est exposé par `electron/preload.ts` (contextBridge).
      const pong = await page.evaluate(() =>
        (
          window as unknown as {
            electronAPI: { ping: () => Promise<string> }
          }
        ).electronAPI.ping(),
      )
      expect(pong).toBe('pong')
    } finally {
      await app.close()
    }
  })

  test('garde contextIsolation et sandbox activés', async () => {
    const { app } = await launchElectron()
    try {
      const prefs = await app.evaluate(({ BrowserWindow }) => {
        const win = BrowserWindow.getAllWindows()[0]
        // `getLastWebPreferences()` existe au runtime mais n'est pas exposé
        // par les types Electron : on le caste explicitement.
        const webPreferences = (
          win.webContents as unknown as {
            getLastWebPreferences: () => {
              contextIsolation?: boolean
              sandbox?: boolean
            }
          }
        ).getLastWebPreferences()
        return {
          contextIsolation: webPreferences.contextIsolation,
          sandbox: webPreferences.sandbox,
        }
      })
      expect(prefs.contextIsolation).toBe(true)
      expect(prefs.sandbox).toBe(true)
    } finally {
      await app.close()
    }
  })
})
