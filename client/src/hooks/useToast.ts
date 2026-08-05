import { useSyncExternalStore } from 'react';
import { toastStore } from '../store/toastStore';

export function useToast() {
  const toast = useSyncExternalStore(toastStore.subscribe, toastStore.getSnapshot);
  return { toast, show: toastStore.show, clear: toastStore.clear };
}
