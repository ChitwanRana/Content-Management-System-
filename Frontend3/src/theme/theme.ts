import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Theme {
    customGradients: {
      primary: string;
      hero: string;
      card: string;
    };
  }

  interface ThemeOptions {
    customGradients?: {
      primary?: string;
      hero?: string;
      card?: string;
    };
  }
}

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#2563eb",
    },
    background: {
      default: "#f8fafc",
      paper: "#ffffff",
    },
  },

  shape: {
    borderRadius: 24,
  },

  customGradients: {
    primary:
      "linear-gradient(135deg,#60a5fa 0%,#2563eb 100%)",

    hero:
      "linear-gradient(135deg,#eff6ff 0%,#dbeafe 100%)",

    card:
      "linear-gradient(135deg,#ffffff 0%,#f8fafc 100%)",
  },
});

export const darkTheme = createTheme({
  palette: {
    mode: "dark",

    primary: {
      main: "#60a5fa",
    },

    background: {
      default: "#0f172a",
      paper: "#111827",
    },
  },

  shape: {
    borderRadius: 24,
  },

  customGradients: {
    primary:
      "linear-gradient(135deg,#3b82f6 0%,#1d4ed8 100%)",

    hero:
      "linear-gradient(135deg,#111827 0%,#1e293b 100%)",

    card:
      "linear-gradient(135deg,#1e293b 0%,#0f172a 100%)",
  },
});