import { useEffect } from 'react';
import useAuthStore from '../store/authStore';

export const useAuth = () => {
  const { user, token, isAuthenticated, isLoading, logout, setUser, setToken } = useAuthStore();

  useEffect(() => {
    // Check authentication on mount
    useAuthStore.getState().checkAuth();
  }, []);

  const isAdmin = user?.role === 'admin';

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    isAdmin,
    logout,
    setUser,
    setToken,
  };
};