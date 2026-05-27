import React, { createContext, useState, useEffect, useContext } from 'react';
import type { UserRead, AuthLoginPayload, AuthRegisterPayload } from '../types/auth.types';
import { authService } from '../services/auth.service';

interface AuthContextType {
  user: UserRead | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  loginUser: (payload: AuthLoginPayload) => Promise<void>;
  registerUser: (payload: AuthRegisterPayload) => Promise<string>;
  logoutUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<UserRead | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Synchronize initial session states via automated interceptor refresh routines
  useEffect(() => {
    async function initializeSession() {
      try {
        // A simple fallback check endpoint or profile call can verify the token status.
        // For now, if the session fails to refresh on startup, we treat the user as unauthenticated.
        setIsLoading(false);
      } catch {
        setIsLoading(false);
      }
    }

    // Set up a global event listener to catch session evictions from api.client.ts
    const handleSessionExpired = () => {
      setUser(null);
    };

    window.addEventListener('auth:session_expired', handleSessionExpired);
    initializeSession();

    return () => {
      window.removeEventListener('auth:session_expired', handleSessionExpired);
    };
  }, []);

  async function loginUser(payload: AuthLoginPayload): Promise<void> {
    setIsLoading(true);
    try {
      const response = await authService.login(payload);
      if (response.success) {
        setUser(response.user);
      }
    } finally {
      setIsLoading(false);
    }
  }

  /* FIX: Fixed the typo block inside registerUser */
  async function registerUser(payload: AuthRegisterPayload): Promise<string> {
    setIsLoading(true);
    try {
      const response = await authService.register(payload);
      return response.user_id;
    } finally {
      setIsLoading(false);
    }
  }

  async function logoutUser(): Promise<void> {
    setIsLoading(true);
    try {
      await authService.logout();
    } finally {
      setUser(null);
      setIsLoading(false);
    }
  }

  const contextValue: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    loginUser,
    registerUser,
    logoutUser,
  };

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
}

/**
 * Access hook for consuming identity parameters inside components.
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be executed within an explicit AuthProvider wrapper.');
  }
  return context;
}
