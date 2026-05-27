import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types/auth.types';
import { CircularProgress, Box } from '@mui/material';

export function AdminRoute() {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <CircularProgress size={40} />
      </Box>
    );
  }

  // Intercept and evict unauthorized accounts immediately back to the public discovery feed
  const isAdmin = user?.role === UserRole.ADMIN;
  return isAuthenticated && isAdmin ? <Outlet /> : <Navigate to="/" replace />;
}
