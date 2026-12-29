import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function ProtectedRoute() {
  const location = useLocation();
  const isLoggedIn = useAuthStore((state) => state.isTokenValid());
  const hadToken = useAuthStore((state) => state.token !== null);

  if (!isLoggedIn) {
    return <Navigate to="/login" replace state={{ from: location.pathname, expired: hadToken }} />;
  }

  return <Outlet />;
}