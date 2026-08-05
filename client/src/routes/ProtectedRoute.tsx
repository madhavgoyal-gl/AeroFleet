import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import type { Role } from '../types/common';
import DashboardLayout from '../layouts/DashboardLayout';

interface ProtectedRouteProps {
  allowedRoles: Role[];
  children: ReactNode;
}

// Guards a route by auth + role, then wraps the page in the shared
// dashboard chrome (sidebar/navbar) so pages stay focused on content.
export default function ProtectedRoute({ allowedRoles, children }: ProtectedRouteProps) {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  const hasAccess = user.roles.some((role) => allowedRoles.includes(role));
  if (!hasAccess) {
    return <Navigate to={roleHome(user.roles[0])} replace />;
  }

  return <DashboardLayout>{children}</DashboardLayout>;
}

export function roleHome(role: Role): string {
  switch (role) {
    case 'ADMIN':
      return '/admin';
    case 'CUSTOMER':
      return '/customer';
    case 'WAREHOUSE_MANAGER':
      return '/warehouse';
    case 'DRONE_OPERATOR':
      return '/operator';
    default:
      return '/login';
  }
}
