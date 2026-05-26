import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * High-tier administrative route security layout wrapper.
 * Evicts standard users instantly back to the safe discovery feed.
 */
const AdminRoute = () => {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  const isAdmin = isAuthenticated && user?.role === 'admin';

  return isAdmin ? <Outlet /> : <Navigate to="/" replace />;
};

export default AdminRoute;
