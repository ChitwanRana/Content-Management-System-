import {
  Box,
  Toolbar,
} from "@mui/material";

import { Outlet } from "react-router-dom";

import Navbar from "../components/navigation/Navbar";
import Sidebar from "../components/navigation/Sidebar";

const adminItems = [
  {
    label: "Dashboard",
    path: "/admin/dashboard",
  },
  {
    label: "Users",
    path: "/admin/users",
  },
  {
    label: "Posts",
    path: "/admin/posts",
  },
  {
    label: "Media",
    path: "/admin/media",
  },
  {
    label: "Settings",
    path: "/admin/settings",
  },
];

export default function AdminLayout() {
  return (
    <Box sx={{ display: "flex" }}>
      <Navbar />

      <Sidebar
        items={adminItems}
      />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
        }}
      >
        <Toolbar />

        <Outlet />
      </Box>
    </Box>
  );
}