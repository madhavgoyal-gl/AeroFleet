import { useSyncExternalStore } from 'react';
import { themeStore } from '../store/themeStore';

export function useThemeMode() {
  const mode = useSyncExternalStore(themeStore.subscribe, themeStore.getSnapshot);
  return { mode, toggle: themeStore.toggle };
}
