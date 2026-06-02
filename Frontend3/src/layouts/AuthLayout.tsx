// src/layouts/AuthLayout.tsx

import {
  Box,
  Container,
  Paper,
} from "@mui/material";

import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={3}
          sx={{ p: 4 }}
        >
          <Outlet />
        </Paper>
      </Container>
    </Box>
  );
}