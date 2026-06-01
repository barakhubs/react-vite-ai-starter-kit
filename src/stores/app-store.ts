import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

interface AppState {
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
}

export const useAppStore = create<AppState>()(
  devtools(
    persist(
      (set) => ({
        sidebarOpen: false,
        setSidebarOpen: (open) => set({ sidebarOpen: open }),
      }),
      { name: 'app-store' },
    ),
  ),
)
