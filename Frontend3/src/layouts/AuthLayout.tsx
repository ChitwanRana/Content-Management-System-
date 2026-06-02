import {
  Box,
  Paper,
  Typography,
} from "@mui/material";

import { Outlet } from "react-router-dom";

import ThemeToggle from "../theme/ThemeToggle";

export default function AuthLayout() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        bgcolor: "background.default",
      }}
    >
      <Box
        sx={{
          flex: 1,
          display: {
            xs: "none",
            md: "flex",
          },
          flexDirection: "column",
          justifyContent: "center",
          px: 8,
          background:
            "linear-gradient(135deg, #1976d2 0%, #1565c0 100%)",
          color: "white",
        }}
      >
        <Typography
          variant="h2"
          fontWeight={700}
          gutterBottom
        >
          CMS Platform
        </Typography>

        <Typography
          variant="h5"
          sx={{
            maxWidth: 500,
          }}
        >
          Create, manage and publish content
          with a modern content management
          system.
        </Typography>
      </Box>

      <Box
        sx={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 3,
          position: "relative",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: 20,
            right: 20,
          }}
        >
          <ThemeToggle />
        </Box>

        <Paper
          elevation={6}
          sx={{
            width: "100%",
            maxWidth: 500,
            p: 4,
            borderRadius: 3,
          }}
        >
          <Outlet />
        </Paper>
      </Box>
    </Box>
  );
}