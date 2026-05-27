import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { CircularProgress, Box } from '@mui/material';

export function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth();

  // Block evaluation if the initial session token rotation is processing
  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <CircularProgress size={40} />
      </Box>
    );
  }

  // Force unauthenticated traffic straight onto the login view
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}
