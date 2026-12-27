import React, { createContext, useContext, useEffect, useState } from 'react';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { Usuario } from '../types';
import { registerLocal, loginLocal, getUserByIdLocal } from '../db/auth';

const USER_ID_KEY = 'gym_user_id';

async function getStoredUserId(): Promise<number | null> {
  if (Platform.OS === 'web') {
    const s = globalThis.localStorage?.getItem(USER_ID_KEY);
    return s ? parseInt(s, 10) : null;
  }
  const s = await SecureStore.getItemAsync(USER_ID_KEY);
  return s ? parseInt(s, 10) : null;
}

async function setStoredUserId(id: number): Promise<void> {
  if (Platform.OS === 'web') {
    globalThis.localStorage?.setItem(USER_ID_KEY, String(id));
    return;
  }
  await SecureStore.setItemAsync(USER_ID_KEY, String(id));
}

async function clearStoredUserId(): Promise<void> {
  if (Platform.OS === 'web') {
    globalThis.localStorage?.removeItem(USER_ID_KEY);
    return;
  }
  await SecureStore.deleteItemAsync(USER_ID_KEY);
}

type AuthState = {
  user: Usuario | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
};

const AuthContext = createContext<AuthState | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Usuario | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const id = await getStoredUserId();
        if (id) {
          const u = await getUserByIdLocal(id);
          if (u) setUser(u);
        }
      } catch {
        await clearStoredUserId();
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function login(username: string, password: string) {
    const u = await loginLocal(username, password);
    await setStoredUserId(u.id);
    setUser(u);
  }

  async function register(username: string, password: string) {
    const u = await registerLocal(username, password);
    await setStoredUserId(u.id);
    setUser(u);
  }

  async function logout() {
    await clearStoredUserId();
    setUser(null);
  }

  async function refreshUser() {
    if (!user) return;
    const u = await getUserByIdLocal(user.id);
    if (u) setUser(u);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth fuera de AuthProvider');
  return ctx;
}
