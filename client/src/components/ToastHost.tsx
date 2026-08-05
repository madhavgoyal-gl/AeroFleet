import { Alert, Snackbar } from '@mui/material';
import { useToast } from '../hooks/useToast';

// Renders whatever toast is currently in the global toastStore. Mounted
// once near the root so any service/page can trigger a notification.
export default function ToastHost() {
  const { toast, clear } = useToast();

  return (
    <Snackbar
      open={Boolean(toast)}
      autoHideDuration={4500}
      onClose={clear}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
    >
      {toast ? (
        <Alert onClose={clear} severity={toast.severity} variant="filled" sx={{ borderRadius: 2 }}>
          {toast.message}
        </Alert>
      ) : undefined}
    </Snackbar>
  );
}
