import { Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { roleHome } from '../../routes/ProtectedRoute';

export default function RootRedirect() {
  const { isAuthenticated, user } = useAuth();
  if (isAuthenticated && user) {
    return <Navigate to={roleHome(user.roles[0])} replace />;
  }
  return <Navigate to="/login" replace />;
}
