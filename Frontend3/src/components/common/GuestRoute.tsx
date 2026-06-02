import { Navigate } from "react-router-dom";
import { type ReactNode } from "react";

import { useAuth } from "../../context/AuthContext";

interface GuestRouteProps {
  children: ReactNode;
}

export default function GuestRoute({
  children,
}: GuestRouteProps) {
  const {
    user,
    isAuthenticated,
    isInitializing,
  } = useAuth();

  if (isInitializing) {
    return <div>Loading...</div>;
  }

  if (isAuthenticated) {
    return (
      <Navigate
        to={
          user?.role === "admin"
            ? "/admin/dashboard"
            : "/app/dashboard"
        }
        replace
      />
    );
  }

  return <>{children}</>;
}