import { test, expect } from '@playwright/test'

// Test de fumée : vérifie que la page d'accueil se rend correctement.
// Sert aussi de vérification que l'environnement Playwright fonctionne.
test.describe("Page d'accueil", () => {
  test('affiche le titre et le bouton principal', async ({ page }) => {
    await page.goto('/')

    await expect(
      page.getByRole('heading', { name: 'React + Vite + AI' }),
    ).toBeVisible()
    await expect(
      page.getByRole('button', { name: 'Commencer' }),
    ).toBeVisible()
  })
})
