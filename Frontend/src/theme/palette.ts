import type { PaletteOptions } from '@mui/material/styles';

export const lightPalette: PaletteOptions = {
  mode: 'light',
  primary: { 
    main: '#4f46e5',       // Deep Tech Indigo (Authoritative and modern)
    contrastText: '#ffffff' 
  }, 
  secondary: { 
    main: '#06b6d4'        // Clean Corporate Cyan (Sharp, analytical accent)
  },
  background: { 
    default: '#f8fafc',   // Clean Slate White (Standard for enterprise software)
    paper: '#ffffff' 
  }, 
  text: { 
    primary: '#0f172a',   // Enterprise Dark Slate (Maximizes readability)
    secondary: '#475569'  // Professional Muted Grey
  },
};

export const darkPalette: PaletteOptions = {
  mode: 'dark',
  primary: { 
    main: '#818cf8',       // Luminous Slate Indigo (Clear and professional)
    contrastText: '#0f172a' // Dark Slate for crisp readability on primary items
  },
  secondary: { 
    main: '#22d3ee'        // Electric Cyan (High-contrast for metrics and CTAs)
  },
  background: { 
    default: '#0b0f19',   // Deep Ocean Obsidian (Premium corporate dark base)
    paper: '#111827'      // Elevated Layered Iron Grey
  }, 
  text: { 
    primary: '#f8fafc',   // Off-White Slate
    secondary: '#94a3b8'  // Steel Grey
  },
};
