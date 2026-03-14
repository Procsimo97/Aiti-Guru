import { create } from 'zustand';
import * as authApi from '@/api/auth';
import type { AuthUser } from '@/types';

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  login: (username: string, password: string, remember: boolean) => Promise<void>;
  logout: () => void;
  restoreSession: () => Promise<void>;
}

function getStoredToken(): string | null {
  return localStorage.getItem('token') ?? sessionStorage.getItem('token');
}

function storeToken(token: string, remember: boolean): void {
  if (remember) {
    localStorage.setItem('token', token);
  } else {
    sessionStorage.setItem('token', token);
  }
}

function clearToken(): void {
  localStorage.removeItem('token');
  sessionStorage.removeItem('token');
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  loading: true,
  error: null,

  login: async (username, password, remember) => {
    set({ loading: true, error: null });
    try {
      const user = await authApi.login(username, password);
      storeToken(user.accessToken, remember);
      set({ user, token: user.accessToken, loading: false });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Ошибка авторизации';
      set({ error: message, loading: false });
      throw err;
    }
  },

  logout: () => {
    clearToken();
    set({ user: null, token: null, error: null });
  },

  restoreSession: async () => {
    const token = getStoredToken();
    if (!token) {
      set({ loading: false });
      return;
    }
    try {
      const user = await authApi.getMe(token);
      set({ user: { ...user, accessToken: token, refreshToken: '' }, token, loading: false });
    } catch {
      clearToken();
      set({ loading: false });
    }
  },
}));
