import { app, BrowserWindow, ipcMain } from 'electron'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

// `package.json` définit `"type": "module"` : le process main est donc buildé en ESM
// (dist-electron/main.js). `__dirname` / `__filename` n'existent pas en ESM et doivent
// être reconstruits depuis `import.meta.url`.
const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Arborescence buildée :
//   dist-electron/main.js      <- ce fichier
//   dist-electron/preload.mjs  <- preload (buildé en CJS, suffixé .mjs par le plugin)
//   dist/index.html            <- renderer (buildé par Vite)
const RENDERER_DIST = path.join(__dirname, '../dist')
const PRELOAD = path.join(__dirname, 'preload.mjs')

let mainWindow: BrowserWindow | null = null

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    title: 'react-vite-ai',
    webPreferences: {
      preload: PRELOAD,
    },
  })

  // `VITE_DEV_SERVER_URL` est injecté par vite-plugin-electron pendant `vite serve`.
  const devServerUrl = process.env.VITE_DEV_SERVER_URL

  if (devServerUrl) {
    void mainWindow.loadURL(devServerUrl)
    mainWindow.webContents.openDevTools({ mode: 'detach' })
  } else {
    void mainWindow.loadFile(path.join(RENDERER_DIST, 'index.html'))
  }

  mainWindow.on('closed', () => {
    mainWindow = null
  })
}

app.whenReady().then(() => {
  // Canal IPC d'exemple, exposé au renderer via `electron/preload.ts`.
  ipcMain.handle('ping', () => 'pong')

  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
