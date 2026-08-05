import { ThemeProvider, CssBaseline } from '@mui/material';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { buildTheme } from './theme/theme';
import { useThemeMode } from './hooks/useThemeMode';
import ToastHost from './components/ToastHost';

import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ProfilePage from './pages/shared/ProfilePage';
import NotFoundPage from './pages/misc/NotFoundPage';
import RootRedirect from './pages/misc/RootRedirect';

import CustomerDashboard from './pages/customer/CustomerDashboard';
import CreateDeliveryPage from './pages/customer/CreateDeliveryPage';
import DeliveriesPage from './pages/customer/DeliveriesPage';

import WarehouseDashboard from './pages/warehouse/WarehouseDashboard';
import PackagesPage from './pages/warehouse/PackagesPage';

import FleetCommand from './pages/operator/FleetCommand';
import DispatchConsole from './pages/operator/DispatchConsole';
import MaintenancePage from './pages/operator/MaintenancePage';

import AdminDashboard from './pages/admin/AdminDashboard';
import UsersPage from './pages/admin/UsersPage';
import WarehousesPage from './pages/admin/WarehousesPage';
import DronesPage from './pages/admin/DronesPage';
import DeliveriesOverviewPage from './pages/admin/DeliveriesOverviewPage';

import ProtectedRoute from './routes/ProtectedRoute';

const ALL_ROLES = ['ADMIN', 'CUSTOMER', 'WAREHOUSE_MANAGER', 'DRONE_OPERATOR'] as const;

export default function App() {
  const { mode } = useThemeMode();
  const theme = buildTheme(mode);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ToastHost />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RootRedirect />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Shared -- any authenticated role */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute allowedRoles={[...ALL_ROLES]}>
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          {/* Customer Portal */}
          <Route
            path="/customer"
            element={
              <ProtectedRoute allowedRoles={['CUSTOMER']}>
                <CustomerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/customer/create-delivery"
            element={
              <ProtectedRoute allowedRoles={['CUSTOMER']}>
                <CreateDeliveryPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/customer/deliveries"
            element={
              <ProtectedRoute allowedRoles={['CUSTOMER']}>
                <DeliveriesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/customer/profile"
            element={
              <ProtectedRoute allowedRoles={['CUSTOMER']}>
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          {/* Warehouse Manager Portal */}
          <Route
            path="/warehouse"
            element={
              <ProtectedRoute allowedRoles={['WAREHOUSE_MANAGER']}>
                <WarehouseDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/warehouse/packages"
            element={
              <ProtectedRoute allowedRoles={['WAREHOUSE_MANAGER']}>
                <PackagesPage />
              </ProtectedRoute>
            }
          />

          {/* Drone Operator Hub */}
          <Route
            path="/operator"
            element={
              <ProtectedRoute allowedRoles={['DRONE_OPERATOR']}>
                <FleetCommand />
              </ProtectedRoute>
            }
          />
          <Route
            path="/operator/dispatch"
            element={
              <ProtectedRoute allowedRoles={['DRONE_OPERATOR']}>
                <DispatchConsole />
              </ProtectedRoute>
            }
          />
          <Route
            path="/operator/maintenance"
            element={
              <ProtectedRoute allowedRoles={['DRONE_OPERATOR']}>
                <MaintenancePage />
              </ProtectedRoute>
            }
          />

          {/* Admin Control Center */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <UsersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/warehouses"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <WarehousesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/drones"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <DronesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/deliveries"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <DeliveriesOverviewPage />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
