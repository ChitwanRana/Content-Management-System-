// src/App.tsx

import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import AuthLayout from "./layouts/AuthLayout";
import GuestRoute from "./components/common/GuestRoute";
import ProtectedRoute from "./components/common/ProtectedRoute";

import LoginPage from "./pages/auth/LoginPage";
import AdminLoginPage from "./pages/auth/AdminLoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import VerifyOtpPage from "./pages/auth/VerifyOtpPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "./pages/auth/ResetPasswordPage";

import AuthorDashboardPage from "./pages/author/AuthorDashboardPage";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Navigate
              to="/auth/login"
              replace
            />
          }
        />

        {/* AUTH */}

        <Route
          element={
            <GuestRoute>
              <AuthLayout />
            </GuestRoute>
          }
        >
          <Route
            path="/auth/login"
            element={<LoginPage />}
          />

          <Route
            path="/admin/login"
            element={<AdminLoginPage />}
          />

          <Route
            path="/auth/register"
            element={<RegisterPage />}
          />

          <Route
            path="/auth/verify-otp"
            element={<VerifyOtpPage />}
          />

          <Route
            path="/auth/forgot-password"
            element={<ForgotPasswordPage />}
          />

          <Route
            path="/auth/reset-password"
            element={<ResetPasswordPage />}
          />
        </Route>

        {/* ADMIN */}

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute
              requiredRole="admin"
            >
              <AdminDashboardPage />
            </ProtectedRoute>
          }
        />

        {/* AUTHOR */}

        <Route
          path="/app/dashboard"
          element={
            <ProtectedRoute>
              <AuthorDashboardPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={
            <Navigate
              to="/auth/login"
              replace
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}