// src/components/layout/admin/AdminLayout.tsx
import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Box, AppBar, Toolbar, Typography, Switch, IconButton, Drawer, useMediaQuery, useTheme } from '@mui/material';
import { LightMode, DarkMode, Menu as MenuIcon, AdminPanelSettings } from '@mui/icons-material';
import { AdminSidebar } from './AdminSidebar';

interface AdminLayoutProps {
  themeMode: 'light' | 'dark';
  onToggleTheme: () => void;
}

const SIDEBAR_WIDTH = 260;

export function AdminLayout({ themeMode, onToggleTheme }: AdminLayoutProps) {
  const navigate = useNavigate();
  const theme = useTheme();
  
  // Handles automated off-canvas collapse behaviors across mobile vs desktop viewports
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleDrawerToggle() {
    setMobileOpen((prev) => !prev);
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      
      {/* 🔐 STRICT ADMINISTRATIVE STATIC UTILITY HEADER HEADER */}
      <AppBar 
        position="fixed" 
        color="default" 
        elevation={0} 
        sx={{ 
          borderBottom: '1px solid', 
          borderColor: 'divider', 
          bgcolor: 'background.paper',
          zIndex: (theme) => theme.zIndex.drawer + 1 
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', px: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {isMobile && (
              <IconButton color="inherit" edge="start" onClick={handleDrawerToggle} sx={{ mr: 1 }}>
                <MenuIcon />
              </IconButton>
            )}
            <AdminPanelSettings color="error" />
            <Typography variant="subtitle1" onClick={() => navigate('/')} sx={{ fontWeight: 900, cursor: 'pointer', letterSpacing: '-0.5px' }}>
              CoreCMS <Box component="span" sx={{ color: 'error.main', fontSize: '12px', fontWeight: 700 }}>CONTROL LOGS</Box>
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {/* Custom Modern Sliding Theme Switcher */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, bgcolor: 'action.hover', px: 1.5, py: 0.5, borderRadius: 20 }}>
              <LightMode sx={{ fontSize: 14, color: themeMode === 'light' ? 'amber.main' : 'text.disabled' }} />
              <Switch checked={themeMode === 'dark'} onChange={onToggleTheme} size="small" />
              <DarkMode sx={{ fontSize: 14, color: themeMode === 'dark' ? 'primary.main' : 'text.disabled' }} />
            </Box>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Responsive Navigation Side Drawer Shell Layer */}
      <Box component="nav" sx={{ width: { md: SIDEBAR_WIDTH }, flexShrink: { md: 0 } }}>
        {isMobile ? (
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{ keepMounted: true }} // Optimizes fluid performance layout loops on mobile browsers
            sx={{
              '& .MuiDrawer-paper': { boxSizing: 'border-box', width: SIDEBAR_WIDTH, bgcolor: 'background.paper' },
            }}
          >
            <AdminSidebar onClose={handleDrawerToggle} />
          </Drawer>
        ) : (
          <Drawer
            variant="permanent"
            open
            sx={{
              '& .MuiDrawer-paper': { boxSizing: 'border-box', width: SIDEBAR_WIDTH, bgcolor: 'background.paper', borderRight: '1px solid', borderColor: 'divider' },
            }}
          >
            <AdminSidebar />
          </Drawer>
        )}
      </Box>

      {/* 📥 DYNAMIC ADMINISTRATIVE MODULE DATA GRID TARGET CONTAINER */}
      <Box 
        component="main" 
        sx={{ 
          flexGrow: 1, 
          p: 4, 
          width: { md: `calc(100% - ${SIDEBAR_WIDTH}px)` },
          mt: '64px', // Standard configuration clearance offset height matching the global utility header
          bgcolor: 'background.default'
        }}
      >
        <Outlet />
      </Box>

    </Box>
  );
}
