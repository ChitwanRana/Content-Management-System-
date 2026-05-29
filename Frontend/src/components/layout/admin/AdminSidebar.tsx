// src/components/layout/admin/AdminSidebar.tsx
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar, Divider, Button } from '@mui/material';
import { Group, AssignmentLate, Security, ReceiptLong, ExitToApp } from '@mui/icons-material';
import { useAuth } from '../../../context/AuthContext';

interface AdminSidebarProps {
  onClose?: () => void;
}

export function AdminSidebar({ onClose }: AdminSidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { logoutUser } = useAuth();

  const navigationItems = [
    { text: 'User Ledger', path: '/admin/users', icon: <Group fontSize="small" /> },
    { text: 'Content Audit', path: '/admin/content', icon: <AssignmentLate fontSize="small" /> },
    { text: 'Compliance Matrix', path: '/admin/compliance', icon: <Security fontSize="small" /> },
    { text: 'Audit Terminal', path: '/admin/audit', icon: <ReceiptLong fontSize="small" /> }
  ];

  function handleItemClick(targetPath: string) {
    navigate(targetPath);
    if (onClose) onClose(); // Clean fallback execution hook for mobile sheets
  }

  async function handleAdminExit() {
    await logoutUser();
    navigate('/login');
  }

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', pt: '64px' }}>
      <Box>
        <List sx={{ px: 2, py: 2 }}>
          {navigationItems.map((item) => {
            const isSelected = location.pathname === item.path;
            
            return (
              <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  onClick={() => handleItemClick(item.path)}
                  sx={{
                    borderRadius: 2,
                    py: 1.2,
                    bgcolor: isSelected ? 'action.selected' : 'transparent',
                    color: isSelected ? 'primary.main' : 'text.secondary',
                    '&:hover': { bgcolor: 'action.hover' }
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 36, color: isSelected ? 'primary.main' : 'text.disabled' }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText 
                    primary={item.text} 
                    primaryTypographyProps={{ variant: 'body2', fontWeight: isSelected ? 700 : 500 }} 
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>

      {/* Global Administrative Log-out Exit Anchor Node */}
      <Box sx={{ p: 3 }}>
        <Divider sx={{ mb: 2 }} />
        <Button
          variant="soft"
          color="error"
          fullWidth
          startIcon={<ExitToApp />}
          onClick={handleAdminExit}
          sx={{ textTransform: 'none', fontWeight: 600, borderRadius: 2, bgcolor: 'action.hover' }}
        >
          Exit Control Logs
        </Button>
      </Box>
    </Box>
  );
}
