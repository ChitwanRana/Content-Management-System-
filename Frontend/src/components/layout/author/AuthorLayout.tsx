import { Outlet } from 'react-router-dom';
import { Box } from '@mui/material';
import { Navbar } from '../Navbar';

interface AuthorLayoutProps {
  themeMode: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function AuthorLayout({ themeMode, onToggleTheme }: AuthorLayoutProps) {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      <Navbar themeMode={themeMode} onToggleTheme={onToggleTheme} />
      
      <Box component="main" sx={{ flexGrow: 1 }}>
        <Outlet />
      </Box>
      
    </Box>
  );
}
