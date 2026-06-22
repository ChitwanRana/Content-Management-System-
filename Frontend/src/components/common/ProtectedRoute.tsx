import { Navigate } from "react-router-dom";
import { type ReactNode } from "react";

import { useAuth } from "../../context/AuthContext";

interface ProtectedRouteProps {
  children: ReactNode;
  requiredRole?: "admin" | "author";
}

export default function ProtectedRoute({
  children,
  requiredRole,
}: ProtectedRouteProps) {
  const {
    user,
    isAuthenticated,
    isInitializing,
  } = useAuth();

  if (isInitializing) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to={
          requiredRole === "admin"
            ? "/admin/login"
            : "/auth/login"
        }
        replace
      />
    );
  }

  if (
    requiredRole &&
    user?.role !== requiredRole
  ) {
    return (
      <Navigate
        to={
          user?.role === "admin"
            ? "/admin/dashboard"
            : "/app/workspace"
        }
        replace
      />
    );
  }

  return <>{children}</>;
}