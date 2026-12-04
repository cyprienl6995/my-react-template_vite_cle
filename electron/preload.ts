import { contextBridge, ipcRenderer } from 'electron'

// API minimale et typée exposée au renderer via le context bridge.
// `contextIsolation` reste activé (défaut Electron) : le renderer n'a pas accès direct à Node.
const electronAPI = {
  ping: (): Promise<string> => ipcRenderer.invoke('ping'),
}

contextBridge.exposeInMainWorld('electronAPI', electronAPI)

export type ElectronAPI = typeof electronAPI
