import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  TextField,
  InputAdornment,
  Avatar,
  Chip,
} from "@mui/material";

import { Search as SearchIcon } from "@mui/icons-material";

import NotificationMenu from "./NotificationMenu";

import ProfileMenu from "./ProfileMenu";

import ThemeToggle from "../../theme/ThemeToggle";

export default function Navbar() {
  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{
        borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
        background: (theme) =>
          theme.palette.mode === "dark"
            ? "rgba(15, 23, 42, 0.8)"
            : "rgba(255, 255, 255, 0.9)",
        backdropFilter: "blur(10px)",
      }}
    >
      <Toolbar sx={{ gap: 2 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <Avatar
            sx={{
              width: 36,
              height: 36,
              background:
                "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
              fontSize: "1rem",
              fontWeight: 700,
            }}
          >
            C
          </Avatar>

          <Typography
            variant="h6"
            fontWeight={700}
            sx={{
              display: { xs: "none", sm: "block" },
              background:
                "linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            CMS Platform
          </Typography>
        </Box>

        <Box sx={{ flexGrow: 1, maxWidth: 480 }}>
          <TextField
            size="small"
            placeholder="Search posts, drafts, media..."
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 3,
                background: (theme) =>
                  theme.palette.mode === "dark"
                    ? "rgba(30, 41, 59, 0.5)"
                    : "rgba(248, 250, 252, 1)",
              },
            }}
          />
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Chip
            label="Pro"
            size="small"
            sx={{
              background:
                "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)",
              color: "white",
              fontWeight: 600,
              display: { xs: "none", md: "flex" },
            }}
          />

          <ThemeToggle />

          <NotificationMenu />

          <ProfileMenu />
        </Box>
      </Toolbar>
    </AppBar>
  );
}