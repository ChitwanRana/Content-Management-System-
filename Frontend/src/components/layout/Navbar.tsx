// src/components/layout/Navbar.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Box, Button, Switch, Avatar, Menu, MenuItem, ListItemIcon, Divider } from '@mui/material';
import { LightMode, DarkMode, Logout, AddBox, Article, AccountCircle } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';

interface NavbarProps {
  themeMode: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Navbar({ themeMode, onToggleTheme }: NavbarProps) {
  const navigate = useNavigate();
  const { isAuthenticated, user, logoutUser } = useAuth();
  
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const isMenuOpen = Boolean(anchorEl);

  async function handleLogoutClick() {
    setAnchorEl(null);
    await logoutUser();
    navigate('/login');
  }

  return (
    <AppBar position="sticky" color="default" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
      <Toolbar sx={{ justifyContent: 'space-between', maxWidth: 1400, width: '100%', margin: '0 auto', px: { xs: 2, sm: 4 } }}>
        
        <Typography variant="h6" onClick={() => navigate('/')} sx={{ fontWeight: 800, cursor: 'pointer', letterSpacing: '-0.5px', color: 'text.primary' }}>
          ⚡ CORE<Box component="span" sx={{ color: 'primary.main' }}>CMS</Box>
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {/* Custom Modern Sliding Theme Switcher */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, bgcolor: 'action.hover', px: 1.5, py: 0.5, borderRadius: 20 }}>
            <LightMode sx={{ fontSize: 16, color: themeMode === 'light' ? 'amber.main' : 'text.disabled' }} />
            <Switch checked={themeMode === 'dark'} onChange={onToggleTheme} size="small" />
            <DarkMode sx={{ fontSize: 16, color: themeMode === 'dark' ? 'primary.main' : 'text.disabled' }} />
          </Box>

          {/* 🚀 TRUE IDENTITY LIVE STATE FILTER RENDER MATRIX */}
          {isAuthenticated ? (
            <>
              {/* Contextual Create Post Button - Visible Only If Authenticated */}
              <Button 
                variant="outlined" 
                size="small" 
                startIcon={<AddBox />} 
                onClick={() => navigate('/dashboard')}
                sx={{ textTransform: 'none', fontWeight: 600, borderRadius: 2 }}
              >
                Create Post
              </Button>

              {/* Profile Avatar Selection Dropdown Control Node */}
              <Avatar 
                onClick={(e) => setAnchorEl(e.currentTarget)}
                src={user?.profile?.avatar_url || undefined} 
                sx={{ width: 36, height: 36, bgcolor: 'primary.main', cursor: 'pointer', fontWeight: 600, fontSize: 14 }}
              >
                {user?.profile?.name?.charAt(0).toUpperCase() || 'A'}
              </Avatar>

              <Menu
                anchorEl={anchorEl}
                open={isMenuOpen}
                onClose={() => setAnchorEl(null)}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                PaperProps={{ sx: { mt: 1.5, minWidth: 200, borderRadius: 3, boxShadow: '0px 8px 16px rgba(0,0,0,0.08)' } }}
              >
                <Box sx={{ px: 2, py: 1.5 }}>
                  <Typography variant="subtitle2" fontWeight={700} noWrap>{user?.profile?.name || 'Author'}</Typography>
                  <Typography variant="caption" color="text.secondary" noWrap display="block">{user?.email}</Typography>
                </Box>
                <Divider sx={{ my: 0.5 }} />
                
                {/* 🚀 New Feature: Explicit Feed Navigation Path Trigger inside Dropdown */}
                <MenuItem onClick={() => { setAnchorEl(null); navigate('/'); }}>
                  <ListItemIcon><Article fontSize="small" /></ListItemIcon>
                  Discovery Feed
                </MenuItem>

                <MenuItem onClick={() => { setAnchorEl(null); navigate('/profile'); }}>
                  <ListItemIcon><AccountCircle fontSize="small" /></ListItemIcon>
                  My Profile Center
                </MenuItem>

                <Divider sx={{ my: 0.5 }} />

                <MenuItem onClick={handleLogoutClick} sx={{ color: 'error.main' }}>
                  <ListItemIcon><Logout fontSize="small" color="error" /></ListItemIcon>
                  Sign Out
                </MenuItem>
              </Menu>
            </>
          ) : (
            // Renders only if unauthenticated. Disappears completely upon successful user login.
            <Button variant="contained" disableElevation onClick={() => navigate('/login')} sx={{ borderRadius: 2, px: 3, textTransform: 'none', fontWeight: 600 }}>
              Sign In
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
