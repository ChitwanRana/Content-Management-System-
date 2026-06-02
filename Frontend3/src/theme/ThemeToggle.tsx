import {
  IconButton,
} from "@mui/material";

import {
  DarkMode,
  LightMode,
} from "@mui/icons-material";

import {
  useThemeMode,
} from "../context/ThemeContext";

export default function ThemeToggle() {
  const {
    darkMode,
    toggleTheme,
  } = useThemeMode();

  return (
    <IconButton
      onClick={toggleTheme}
    >
      {darkMode ? (
        <LightMode />
      ) : (
        <DarkMode />
      )}
    </IconButton>
  );
}