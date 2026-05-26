import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
/**
 * High-order guard layout protecting basic authenticated workspaces.
 * Redirects unauthenticated traffic directly to the login portal.
 */
const GuardedRoute = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default GuardedRoute;
