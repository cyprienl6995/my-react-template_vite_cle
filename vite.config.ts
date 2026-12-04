import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import electron from 'vite-plugin-electron/simple'

/**
 * Switch Electron.
 * - Recommandé et cross-platform : `vite --mode electron` (voir les scripts npm).
 * - Conservé pour compatibilité Unix : `ELECTRON=true vite`.
 */
function isElectronMode(mode: string): boolean {
  return mode === 'electron' || process.env.ELECTRON === 'true'
}

export default defineConfig(async ({ mode }) => {
  const isElectron = isElectronMode(mode)

  return {
    plugins: [
      react(),
      tailwindcss(),
      babel({ presets: [reactCompilerPreset()] }),
      // `electron()` renvoie une Promise<Plugin[]> : on l'attend (config async).
      // Au build, le plugin force `base: "./"` pour que le renderer marche en `file://`.
      ...(isElectron
        ? await electron({
            main: { entry: 'electron/main.ts' },
            preload: { input: 'electron/preload.ts' },
          })
        : []),
    ],
  }
})
