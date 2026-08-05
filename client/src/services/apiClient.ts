import axios from 'axios';
import { authStore } from '../store/authStore';
import { toastStore } from '../store/toastStore';

// Single Axios instance for the whole app. All requests go through the
// API Gateway on port 8080 (see AeroFleet_Documentation.md section 1),
// which routes to the correct microservice.
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach the JWT to every outgoing request automatically.
apiClient.interceptors.request.use((config) => {
  const token = authStore.getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Centralized error handling for expired/invalid sessions and common HTTP errors.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const message = error?.response?.data?.message;

    if (status === 401) {
      authStore.logout();
      toastStore.show(message || 'Your session has expired. Please log in again.', 'error');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    } else if (status === 403) {
      toastStore.show(message || "You don't have permission to do that.", 'error');
    } else if (status === 404) {
      toastStore.show(message || 'The requested resource was not found.', 'error');
    } else if (status && status >= 500) {
      toastStore.show(message || 'AeroFleet servers are having trouble. Please try again shortly.', 'error');
    }

    return Promise.reject(error);
  }
);

export default apiClient;
