import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Theme {
    customGradients: {
      primary: string;
      hero: string;
      card: string;
      accent: string;
    };
  }

  interface ThemeOptions {
    customGradients?: {
      primary?: string;
      hero?: string;
      card?: string;
      accent?: string;
    };
  }
}

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#6366f1",
      light: "#818cf8",
      dark: "#4f46e5",
    },
    secondary: {
      main: "#8b5cf6",
      light: "#a78bfa",
      dark: "#7c3aed",
    },
    background: {
      default: "#fafbfc",
      paper: "#ffffff",
    },
    text: {
      primary: "#1a1a2e",
      secondary: "#4a5568",
    },
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", "Roboto", sans-serif',
    h1: {
      fontWeight: 800,
      letterSpacing: "-0.02em",
    },
    h2: {
      fontWeight: 700,
      letterSpacing: "-0.01em",
    },
    h3: {
      fontWeight: 700,
    },
    h4: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 16,
  },
  customGradients: {
    primary: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
    hero: "linear-gradient(135deg, #fafbfc 0%, #eef2ff 50%, #faf5ff 100%)",
    card: "linear-gradient(135deg, #ffffff 0%, #fafbfc 100%)",
    accent: "linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)",
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          borderRadius: "12px",
          padding: "12px 24px",
        },
        contained: {
          boxShadow: "0 4px 12px rgba(99, 102, 241, 0.25)",
          "&:hover": {
            boxShadow: "0 6px 20px rgba(99, 102, 241, 0.35)",
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: "12px",
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
  },
});

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#818cf8",
      light: "#a5b4fc",
      dark: "#6366f1",
    },
    secondary: {
      main: "#a78bfa",
      light: "#c4b5fd",
      dark: "#8b5cf6",
    },
    background: {
      default: "#0a0f1c",
      paper: "#111827",
    },
    text: {
      primary: "#f1f5f9",
      secondary: "#94a3b8",
    },
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", "Roboto", sans-serif',
    h1: {
      fontWeight: 800,
      letterSpacing: "-0.02em",
    },
    h2: {
      fontWeight: 700,
      letterSpacing: "-0.01em",
    },
    h3: {
      fontWeight: 700,
    },
    h4: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 16,
  },
  customGradients: {
    primary: "linear-gradient(135deg, #818cf8 0%, #a78bfa 100%)",
    hero: "linear-gradient(135deg, #0a0f1c 0%, #111827 50%, #1a1f2e 100%)",
    card: "linear-gradient(135deg, #111827 0%, #0f172a 100%)",
    accent: "linear-gradient(135deg, #06b6d4 0%, #a78bfa 100%)",
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          borderRadius: "12px",
          padding: "12px 24px",
        },
        contained: {
          boxShadow: "0 4px 12px rgba(129, 140, 248, 0.25)",
          "&:hover": {
            boxShadow: "0 6px 20px rgba(129, 140, 248, 0.35)",
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: "12px",
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
  },
});