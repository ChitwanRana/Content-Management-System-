import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { type AuthSessionState, type User, type Profile } from '../types/user';
import { apiClient } from '../services/api/apiClient';

interface AuthContextType extends AuthSessionState {
  loginSession: (token: string, user: User, profile: Profile) => void;
  logoutSession: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<AuthSessionState>({
    user: null,
    profile: null,
    isAuthenticated: false,
    isLoading: true,
  });

  const loginSession = (token: string, user: User, profile: Profile) => {
    localStorage.setItem('access_token', token);
    setState({
      user,
      profile,
      isAuthenticated: true,
      isLoading: false,
    });
  };

  const logoutSession = () => {
    localStorage.removeItem('access_token');
    setState({
      user: null,
      profile: null,
      isAuthenticated: false,
      isLoading: false,
    });
  };

  useEffect(() => {
    const synchronizeSession = async () => {
      const token = localStorage.getItem('access_token');
      if (!token) {
        setState((prev) => ({ ...prev, isLoading: false }));
        return;
      }

      try {
        // Hydrate session profile parameters on app init or bootstrapper reload
        const res = await apiClient.get('/auth/me');
        setState({
          user: res.data.data.user,
          profile: res.data.data.profile,
          isAuthenticated: true,
          isLoading: false,
        });
      } catch (err) {
        // Fallback clean context wipe on network handshaking failures
        logoutSession();
      }
    };

    // Global listener catch for the Axios 401 eviction event stream
    const handleAuthEviction = () => logoutSession();
    window.addEventListener('auth_eviction', handleAuthEviction);
    
    synchronizeSession();

    return () => {
      window.removeEventListener('auth_eviction', handleAuthEviction);
    };
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, loginSession, logoutSession }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be invoked within an authorized AuthProvider container root.');
  }
  return context;
};
