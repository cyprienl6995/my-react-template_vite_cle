import { create } from 'zustand'

// Exemple de store Zustand : un store = un domaine (ici, l'utilisateur).
// À adapter ou dupliquer pour chaque domaine (useCartStore, useSettingsStore...).
interface UserState {
  name: string
  setName: (name: string) => void
  reset: () => void
}

export const useUserStore = create<UserState>((set) => ({
  name: '',
  setName: (name: string) => set({ name }),
  reset: () => set({ name: '' }),
}))
