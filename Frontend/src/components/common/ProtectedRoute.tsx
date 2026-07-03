import { Box, LinearProgress } from "@mui/material";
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
  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        width: "100vw",
        zIndex: 99999,
      }}
    >
      <LinearProgress color="primary" sx={{ height: 4 }} />
    </Box>
  );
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