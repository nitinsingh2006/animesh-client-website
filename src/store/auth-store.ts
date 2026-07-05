import { create } from "zustand"
import type { AppRole } from "@/lib/roles"

interface AuthState {
  role: AppRole | null
  isAuthenticated: boolean
  setAuth: (role: AppRole) => void
  clearAuth: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  role: null,
  isAuthenticated: false,
  setAuth: (role) => set({ role, isAuthenticated: true }),
  clearAuth: () => set({ role: null, isAuthenticated: false }),
}))
