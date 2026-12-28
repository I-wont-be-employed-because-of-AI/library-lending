import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { AuthUser } from '../types/auth';
import * as authService from '../services/authService';

interface AuthState {
  token: string | null;
  expiresAt: number | null;
  user: AuthUser | null;
  loginUser: (username: string, password: string) => Promise<void>;
  logoutUser: () => void;
  isTokenValid: () => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      expiresAt: null,
      user: null,

      loginUser: async (username, password) => {
        const result = await authService.login(username, password);
        set({ token: result.token, expiresAt: result.expiresAt, user: result.user });
      },

      logoutUser: () => set({ token: null, expiresAt: null, user: null }),

      // Logged in only if we have a token AND it has not expired
      isTokenValid: () => {
        const { token, expiresAt } = get();
        return token !== null && expiresAt !== null && Date.now() < expiresAt;
      },
    }),
    {
      name: 'library-auth',
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        token: state.token,
        expiresAt: state.expiresAt,
        user: state.user,
      }),
    },
  ),
);