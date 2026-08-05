// Lightweight external store for the light/dark theme toggle (no Context API).
export type ThemeMode = 'light' | 'dark';

const THEME_KEY = 'aerofleet_theme';

function readMode(): ThemeMode {
  const stored = localStorage.getItem(THEME_KEY);
  return stored === 'light' || stored === 'dark' ? stored : 'dark';
}

let mode: ThemeMode = readMode();
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

export const themeStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot(): ThemeMode {
    return mode;
  },
  toggle() {
    mode = mode === 'dark' ? 'light' : 'dark';
    localStorage.setItem(THEME_KEY, mode);
    emit();
  },
  set(next: ThemeMode) {
    mode = next;
    localStorage.setItem(THEME_KEY, mode);
    emit();
  },
};
