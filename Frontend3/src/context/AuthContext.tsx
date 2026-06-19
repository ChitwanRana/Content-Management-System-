// import {
//   createContext,
//   useContext,
//   useEffect,
//   useMemo,
//   useState,
//   type ReactNode,
// } from "react";

// import type { AuthContextType, User } from "../types/auth.types";

// import { authService } from "../services/authService";
// import { tokenService } from "../services/tokenService";

// const AuthContext = createContext<AuthContextType | null>(null);

// interface Props {
//   children: ReactNode;
// }

// export function AuthProvider({ children }: Props) {
//   const [user, setUser] = useState<User | null>(null);

//   const [isInitializing, setIsInitializing] = useState(true);

//   const login = async (email: string, password: string) => {
//     const currentUser = await authService.login(email, password);

//     setUser(currentUser);

//     return currentUser;
//   };

//   const loginWithGoogle = async (token: string) => {
//     const currentUser = await authService.loginWithGoogle(token);

//     setUser(currentUser);

//     return currentUser;
//   };

// const logout = async () => {
//   try {
//     await authService.logout();
//   } finally {
//     tokenService.clearTokens();
//     setUser(null);
//   }
// };

// const restoreSession = async () => {
//   try {
//     const refreshToken = tokenService.getRefreshToken();

//     if (!refreshToken) {
//       console.log("No tokens → skip restoreSession");
//       return;
//     }

//     const currentUser = await authService.restoreSession();
//     setUser(currentUser);
//   } catch (error) {
//     console.log("Restore session failed → clearing auth");

//     tokenService.clearTokens();
//     setUser(null);
//   }
// };

//   useEffect(() => {
//     const initialize = async () => {
//       try {
//         await restoreSession();
//       } finally {
//         setIsInitializing(false);
//       }
//     };

//     void initialize();
//   }, []);

//   const value = useMemo<AuthContextType>(
//     () => ({
//       user,
//       accessToken: tokenService.getAccessToken(),
//       isAuthenticated: !!user,
//       isInitializing,

//       login,
//       loginWithGoogle,
//       logout,
//       restoreSession,
//     }),
//     [user, isInitializing],
//   );

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// }

// export function useAuth(): AuthContextType {
//   const context = useContext(AuthContext);

//   if (!context) {
//     throw new Error("useAuth must be used inside AuthProvider");
//   }

//   return context;
// }

// context/AuthContext.tsx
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
import { authApi } from "../api/authApi"; 

const AuthContext = createContext<AuthContextType | null>(null);

interface Props {
  children: ReactNode;
}

export function AuthProvider({ children }: Props) {
  const [user, setUser] = useState<User | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);
  
  // Track a trigger token state purely to force useMemo to re-evaluate 
  // when an access token changes in our memory tokenService
  const [tokenStamp, setTokenStamp] = useState<string | null>(null);

  const login = async (email: string, password: string) => {
    const currentUser = await authService.login(email, password);
    setUser(currentUser);
    setTokenStamp(tokenService.getAccessToken());
    return currentUser;
  };

  const loginWithGoogle = async (token: string) => {
    const currentUser = await authService.loginWithGoogle(token);
    setUser(currentUser);
    setTokenStamp(tokenService.getAccessToken());
    return currentUser;
  };

  const logout = async () => {
    try {
      await authService.logout();
    } finally {
      tokenService.clearTokens();
      setUser(null);
      setTokenStamp(null);
      localStorage.clear();
      sessionStorage.clear();
    }
  };

  // SILENT REFRESH APPROACH: This safely checks cookies instead of localStorage
  const restoreSession = async () => {
    try {
      console.log("Attempting silent token refresh via cookies...");
      
      // 1. Force a silent refresh call to check if the HttpOnly cookie exists
      const refreshResponse = await authApi.refresh();
      const newAccessToken = refreshResponse.data.access_token;
      
      // 2. Save the fresh token inside RAM
      tokenService.setAccessToken(newAccessToken);
      setTokenStamp(newAccessToken);

      // 3. Request user data now that the RAM token is active
      const currentUser = await authService.restoreSession();
      setUser(currentUser);
    } catch (error) {
      console.log("No valid session cookie found or refresh failed → clearing auth state");
      tokenService.clearTokens();
      setUser(null);
      setTokenStamp(null);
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
      accessToken: tokenService.getAccessToken(), // Dynamically pulls latest value from RAM
      isAuthenticated: !!user,
      isInitializing,

      login,
      loginWithGoogle,
      logout,
      restoreSession,
    }),
    [user, isInitializing, tokenStamp], // tokenStamp dependency ensures updates register correctly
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
