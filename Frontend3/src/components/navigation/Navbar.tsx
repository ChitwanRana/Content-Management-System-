import {
  AppBar,
  Toolbar,
  Box,
  alpha,
  useTheme,
} from "@mui/material";

import NotificationMenu from "./NotificationMenu";
import ProfileMenu from "./ProfileMenu";
import ThemeToggle from "../../theme/ThemeToggle";

export default function Navbar() {
  const theme = useTheme();

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: theme.palette.mode === "dark" ? "background.paper" : "#ffffff",
        borderBottom: `1px solid ${alpha("#e2e8f0", 0.6)}`,
        height: 64,
      }}
    >
      <Toolbar
        sx={{
          minHeight: 64,
          px: 2,
          gap: 1,
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
          <ThemeToggle />
          <NotificationMenu />
          <ProfileMenu />
        </Box>
      </Toolbar>
    </AppBar>
  );
}