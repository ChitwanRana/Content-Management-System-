import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { AuthContextType, User } from "../types/auth.types";

import { authService } from "../services/authService";
import { tokenService } from "../services/tokenService";

const AuthContext = createContext<AuthContextType | null>(null);

interface Props {
  children: ReactNode;
}

export function AuthProvider({ children }: Props) {
  const [user, setUser] = useState<User | null>(null);

  const [isInitializing, setIsInitializing] = useState(true);

  const login = async (email: string, password: string) => {
    const currentUser = await authService.login(email, password);

    setUser(currentUser);

    return currentUser;
  };

  const loginWithGoogle = async (token: string) => {
    const currentUser = await authService.loginWithGoogle(token);

    setUser(currentUser);

    return currentUser;
  };

const logout = async () => {
  await authService.logout();
  tokenService.clearTokens?.();
  setUser(null);
};

const restoreSession = async () => {
  try {
    const accessToken = tokenService.getAccessToken();
    const refreshToken = tokenService.getRefreshToken();

    // ✅ FIX: prevent useless API calls
    if (!accessToken && !refreshToken) {
      console.log("No tokens → skip restoreSession");
      return;
    }

    const currentUser = await authService.restoreSession();
    setUser(currentUser);
  } catch (error) {
    console.log("Restore session failed → clearing auth");

    tokenService.clearTokens?.();
    setUser(null);
  }
};

  useEffect(() => {
    const initialize = async () => {
      try {
        await restoreSession();
      } finally {
        setIsInitializing(false);
      }
    };

    void initialize();
  }, []);

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      accessToken: tokenService.getAccessToken(),
      isAuthenticated: !!user,
      isInitializing,

      login,
      loginWithGoogle,
      logout,
      restoreSession,
    }),
    [user, isInitializing],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
