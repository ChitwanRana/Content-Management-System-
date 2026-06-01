import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  loginApi,
  refreshApi,
  logoutApi,
  googleAuthApi,
} from "../api/auth.api";
import { setAuthToken } from "../api/axios";

interface AuthContextType {
  accessToken: string | null;
  isAuthenticated: boolean;
  login: (data: LoginInput) => Promise<void>;
  logout: () => Promise<void>;
  googleLogin: (token: string) => Promise<void>;
}

interface LoginInput {
  email: string;
  password: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // ✅ INIT AUTH (refresh on app load)
  useEffect(() => {
    const init = async () => {
      try {
        const res = await refreshApi();
        const token = res.data.access_token;
        setAccessToken(token);
      } catch {
        setAccessToken(null);
      } finally {
        setLoading(false);
      }
    };

    init();
  }, []);

  // ✅ SYNC TOKEN TO AXIOS
  useEffect(() => {
    setAuthToken(accessToken);
  }, [accessToken]);

  // ✅ LOGIN
  const login = async (data: LoginInput) => {
    const res = await loginApi(data);
    setAccessToken(res.data.access_token);
  };

  // ✅ GOOGLE LOGIN
  const googleLogin = async (token: string) => {
    const res = await googleAuthApi(token);
    setAccessToken(res.data.access_token);
  };

  // ✅ LOGOUT
  const logout = async () => {
    await logoutApi();
    setAccessToken(null);
  };

  if (loading) return null;

  return (
    <AuthContext.Provider
      value={{
        accessToken,
        isAuthenticated: !!accessToken,
        login,
        logout,
        googleLogin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// ✅ INTERNAL HOOK
export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used inside AuthProvider");
  }
  return context;
};