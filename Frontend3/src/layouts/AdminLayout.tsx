import { Box, useTheme } from "@mui/material";

import { Outlet } from "react-router-dom";

import { useState } from "react";

import AdminSidebar from "../components/navigation/AdminSidebar";
import AdminNavbar from "../components/navigation/AdminNavbar";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const theme = useTheme();

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        background: theme.palette.background.default,
      }}
    >
      <AdminSidebar
        open={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      <Box
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          marginLeft: sidebarOpen ? "280px" : "80px",
          transition: "margin-left 0.3s ease",
        }}
      >
        <AdminNavbar />

        <Box
          sx={{
            flexGrow: 1,
            p: 3,
            maxWidth: "1600px",
            mx: "auto",
            width: "100%",
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}