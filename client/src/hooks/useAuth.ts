import { useSyncExternalStore } from 'react';
import { authStore } from '../store/authStore';

export function useAuth() {
  const state = useSyncExternalStore(authStore.subscribe, authStore.getSnapshot);
  return {
    user: state.user,
    token: state.token,
    isAuthenticated: Boolean(state.token && state.user),
    login: authStore.login,
    logout: authStore.logout,
  };
}
