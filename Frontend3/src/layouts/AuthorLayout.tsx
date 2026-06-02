import {
  Box,
  Toolbar,
} from "@mui/material";

import { Outlet } from "react-router-dom";

import Navbar from "../components/navigation/Navbar";
import Sidebar from "../components/navigation/Sidebar";

const authorItems = [
  {
    label: "Dashboard",
    path: "/app/dashboard",
  },
  {
    label: "Posts",
    path: "/app/posts",
  },
  {
    label: "Pages",
    path: "/app/pages",
  },
  {
    label: "Profile",
    path: "/app/profile",
  },
];

export default function AuthorLayout() {
  return (
    <Box sx={{ display: "flex" }}>
      <Navbar />

      <Sidebar
        items={authorItems}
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