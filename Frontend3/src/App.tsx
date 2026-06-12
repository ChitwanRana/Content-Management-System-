import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import AuthLayout from "./layouts/AuthLayout";
import AuthorLayout from "./layouts/AuthorLayout";

import GuestRoute from "./components/common/GuestRoute";
import ProtectedRoute from "./components/common/ProtectedRoute";

import LandingPage from "./pages/LandingPage";

import LoginPage from "./pages/auth/LoginPage";
import AdminLoginPage from "./pages/auth/AdminLoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import VerifyOtpPage from "./pages/auth/VerifyOtpPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "./pages/auth/ResetPasswordPage";

import WorkspacePage from "./pages/author/WorkSpacePage";
import MyContentPage from "./pages/author/MyContentPage";
import DraftsPage from "./pages/author/DraftsPage";
import FeedPage from "./pages/author/FeedPage";
import CategoriesPage from "./pages/author/CategoriesPage";
import MediaLibraryPage from "./pages/author/MediaLibraryPage";
import NotificationsPage from "./pages/author/NotificationsPage";
import ProfilePage from "./pages/author/ProfilePage";
import SettingsPage from "./pages/author/SettingsPage";
import PostEditorPage from "./pages/author/PostEditorPage";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import PostDetailPage from "./components/cms/feed/PostDetailPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC */}
        <Route path="/" element={<LandingPage />} />

        {/* AUTH (Restricted to non-logged in users only) */}
        <Route
          element={
            <GuestRoute>
              <AuthLayout />
            </GuestRoute>
          }
        >
          <Route path="/auth/login" element={<LoginPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/auth/register" element={<RegisterPage />} />
        </Route>

        {/* SHARED AUTH LAYOUT (Accessible by anyone) */}
        <Route element={<AuthLayout />}>
          <Route path="/auth/verify-otp" element={<VerifyOtpPage />} />
          <Route
            path="/auth/change-password"
            element={<ForgotPasswordPage />}
          />
          <Route path="/auth/reset-password" element={<ResetPasswordPage />} />
        </Route>

        {/* AUTHOR */}

        <Route
          path="/app"
          element={
            <ProtectedRoute>
              <AuthorLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="workspace" replace />} />
          <Route path="workspace" element={<WorkspacePage />} />
          <Route path="workspace/editor" element={<PostEditorPage />} />
          <Route path="workspace/editor/:postId" element={<PostEditorPage />} />
          <Route path="my-content" element={<MyContentPage />} />
          <Route path="drafts" element={<DraftsPage />} />
          <Route path="categories" element={<CategoriesPage />} />
          <Route path="media" element={<MediaLibraryPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="feed" element={<FeedPage/>}/>
          <Route path="posts/:postId" element={<PostDetailPage/>}/>
        </Route>

        {/* ADMIN */}

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboardPage />
            </ProtectedRoute>
          }
        />

        {/* FALLBACK */}

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
