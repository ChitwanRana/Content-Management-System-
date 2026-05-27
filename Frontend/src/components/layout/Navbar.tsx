// src/components/layout/Navbar.tsx
import React from 'react';
import { AppBar, Toolbar, Typography, Box, Button, Switch, Tooltip } from '@mui/material';
import { LightMode, DarkMode } from '@mui/icons-material';

interface NavbarProps {
  themeMode: 'light' | 'dark';
  onToggleTheme: () => void;
  isAuthenticated: boolean;
  onNavigateAuth: () => void;
  onNavigateHome: () => void;
}

export function Navbar({ themeMode, onToggleTheme, isAuthenticated, onNavigateAuth, onNavigateHome }: NavbarProps) {
  return (
    <AppBar position="sticky" color="default" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider', backgroundColor: 'background.paper' }}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Typography variant="h6" onClick={onNavigateHome} sx={{ fontWeight: 800, cursor: 'pointer', letterSpacing: '-0.5px', color: 'text.primary' }}>
          ⚡ CORE<Box component="span" sx={{ color: 'primary.main' }}>CMS</Box>
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          {/* Custom Modern Theme Slider Switch */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, bgcolor: 'action.hover', px: 1.5, py: 0.5, borderRadius: 20 }}>
            <LightMode sx={{ fontSize: 16, color: themeMode === 'light' ? 'amber.main' : 'text.disabled' }} />
            <Switch 
              checked={themeMode === 'dark'} 
              onChange={onToggleTheme} 
              size="small"
              sx={{
                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { bgcolor: 'primary.main' }
              }}
            />
            <DarkMode sx={{ fontSize: 16, color: themeMode === 'dark' ? 'primary.main' : 'text.disabled' }} />
          </Box>

          {!isAuthenticated && (
            <Button variant="contained" disableElevation onClick={onNavigateAuth} sx={{ borderRadius: 2, px: 3 }}>
              Sign In
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
