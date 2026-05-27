// src/App.tsx
import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import { buildAppTheme } from './theme';
import { Navbar } from './components/layout/Navbar';
import { ProtectedRoute } from './components/protected/ProtectedRoute';
import { AdminRoute } from './components/protected/AdminRoute';
import { DiscoveryFeed } from './pages/dashboard/DiscoveryFeed';
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';
import { useAuth } from './context/AuthContext';

export function App() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [themeMode, setThemeMode] = useState<'dark' | 'light'>('dark');

  return (
    <ThemeProvider theme={buildAppTheme(themeMode)}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default' }}>
        
        <Navbar
          themeMode={themeMode}
          onToggleTheme={() => setThemeMode((prev) => (prev === 'light' ? 'dark' : 'light'))}
          isAuthenticated={isAuthenticated}
          onNavigateAuth={() => navigate('/login')}
          onNavigateHome={() => navigate('/')}
        />

        <Routes>
          {/* Public Layer */}
          <Route path="/" element={<DiscoveryFeed initialPosts={[]} />} />
          <Route path="/login" element={<Login onNavigateRegister={() => navigate('/register')} />} />
          <Route path="/register" element={<Register onNavigateLogin={() => navigate('/login')} />} />
          
          {/* Isolated Hidden Admin Login (No Register Link, No Public Lists) */}
          <Route path="/admin-portal-secure" element={<Login isAdminRoute={true} />} />

          {/* Protected Author Workspaces */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Box sx={{ p: 4 }}><h2>Author Area</h2></Box>} />
          </Route>

          {/* Closed-Door System Control Panels */}
          <Route element={<AdminRoute />}>
            <Route path="/admin/users" element={<Box sx={{ p: 4 }}><h2>User Administration Ledger</h2></Box>} />
          </Route>
        </Routes>
        
      </Box>
    </ThemeProvider>
  );
}
