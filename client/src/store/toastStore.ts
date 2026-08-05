// Lightweight external store for global toast notifications (no Context API).
export type ToastSeverity = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: number;
  message: string;
  severity: ToastSeverity;
}

let toast: Toast | null = null;
let counter = 0;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

export const toastStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot(): Toast | null {
    return toast;
  },
  show(message: string, severity: ToastSeverity = 'info') {
    counter += 1;
    toast = { id: counter, message, severity };
    emit();
  },
  clear() {
    toast = null;
    emit();
  },
};
