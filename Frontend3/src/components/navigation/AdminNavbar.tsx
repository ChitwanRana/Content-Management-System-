import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Chip,
  useTheme,
} from "@mui/material";

import { Shield } from "@mui/icons-material";

import ProfileMenu from "./ProfileMenu";
import ThemeToggle from "../../theme/ThemeToggle";
import { useAuth } from "../../context/AuthContext";

export default function AdminNavbar() {
  const theme = useTheme();
  const { user } = useAuth();

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: theme.palette.background.paper,
        borderBottom: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Toolbar sx={{ minHeight: "72px" }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <Shield
            sx={{
              color: theme.palette.primary.main,
              fontSize: 24,
            }}
          />
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              background: theme.customGradients.primary,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Admin Dashboard
          </Typography>
        </Box>

        <Box flexGrow={1} />

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Chip
            label="Admin Access"
            size="small"
            color="primary"
            sx={{
              fontWeight: 600,
              background: theme.customGradients.primary,
            }}
          />
          <ThemeToggle />
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              ml: 2,
              pl: 2,
              borderLeft: `1px solid ${theme.palette.divider}`,
            }}
          >
            <Box sx={{ textAlign: "right" }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {user?.profile?.name || "Admin"}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {user?.email}
              </Typography>
            </Box>
            <ProfileMenu />
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
}