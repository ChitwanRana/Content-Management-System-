// src/App.tsx
import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import { buildAppTheme } from './theme';
import { useAuth } from './context/AuthContext';

// Guards
import { ProtectedRoute } from './components/protected/ProtectedRoute';
import { AdminRoute } from './components/protected/AdminRoute';

// Layouts
import { AuthorLayout } from './components/layout/author/AuthorLayout';

// Pages
import { DiscoveryFeed } from './pages/dashboard/DiscoveryFeed';
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';
import CanvasBuilder from './pages/dashboard/CanvasBuilder';
import ProfileCenter from './pages/dashboard/ProfileCenter';
import { Navbar } from './components/layout/Navbar';

// Admin
import UserLedger from './pages/admin/UserLedger';

export function App() {
  const { isAuthenticated } = useAuth();
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>('dark');

  const toggleTheme = () => {
    setThemeMode(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeProvider theme={buildAppTheme(themeMode)}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default' }}>
        <Routes>

          {/* ✅ AUTHOR SHELL */}
          <Route
            element={
              <AuthorLayout
                themeMode={themeMode}
                onToggleTheme={toggleTheme}
              />
            }
          >
            {/* ✅ PUBLIC */}
            <Route path="/" element={<DiscoveryFeed />} />

            {/* ✅ AUTH */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* ✅ ✅ MAIN LANDING AFTER LOGIN */}
            <Route
              path="/Navbar"
              element={
                <ProtectedRoute>
                  <Navbar
                    themeMode={themeMode}
                    onToggleTheme={toggleTheme}
                  />
                </ProtectedRoute>
              }
            />

            {/* ✅ PROTECTED PAGES */}
            <Route
              path="/canvas"
              element={
                <ProtectedRoute>
                  <CanvasBuilder />
                </ProtectedRoute>
              }
            />

            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfileCenter />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* ✅ ADMIN */}
          <Route
            path="/admin/users"
            element={
              <AdminRoute>
                <UserLedger />
              </AdminRoute>
            }
          />

          {/* ✅ FALLBACK */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </Box>
    </ThemeProvider>
  );
}