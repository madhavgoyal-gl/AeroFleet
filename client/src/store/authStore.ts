// Lightweight external store for auth state (no Context API / Redux, per spec).
// Backed by localStorage so a refresh keeps the session, and exposes a
// subscribe/getSnapshot pair for useSyncExternalStore.
import type { Role } from '../types/common';
import { stripRolePrefix } from '../types/common';

export interface AuthUser {
  authUserId: number; // maps to ProfileResponse.id
  email: string;
  roles: Role[];
}

interface AuthState {
  token: string | null;
  user: AuthUser | null;
}

const TOKEN_KEY = 'aerofleet_token';
const USER_KEY = 'aerofleet_user';

function readState(): AuthState {
  try {
    const token = localStorage.getItem(TOKEN_KEY);
    const rawUser = localStorage.getItem(USER_KEY);
    return {
      token,
      user: rawUser ? (JSON.parse(rawUser) as AuthUser) : null,
    };
  } catch {
    return { token: null, user: null };
  }
}

let state: AuthState = readState();
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

export const authStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot(): AuthState {
    return state;
  },
  setToken(token: string) {
    localStorage.setItem(TOKEN_KEY, token);
    state = { ...state, token };
    emit();
  },
  login(token: string, authUserId: number, email: string, rawRole: string) {
    const roles = [stripRolePrefix(rawRole)];
    const user: AuthUser = { authUserId, email, roles };
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    state = { token, user };
    emit();
  },
  logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    state = { token: null, user: null };
    emit();
  },
  getToken(): string | null {
    return readState().token;
  },
};
