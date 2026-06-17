import { Box, CssBaseline, useTheme, alpha, Tooltip, Typography, Divider } from "@mui/material";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import {
  Dashboard,
  Article,
  Flag,
  History,
  Menu as MenuIcon,
  ChevronLeft,
  Logout,
  AdminPanelSettings,
  ManageAccounts,
  Category,
  Style,
  LightMode,
  DarkMode,
  Email,
  Shield,
} from "@mui/icons-material";

import { useAuth } from "../context/AuthContext";
import { useThemeMode } from "../context/ThemeContext";

const DRAWER_WIDTH = 280;
const DRAWER_WIDTH_COLLAPSED = 80;

interface MenuItem {
  label: string;
  icon: typeof Dashboard;
  path: string;
}

const menuItems: MenuItem[] = [
  { label: "Dashboard", icon: Dashboard, path: "/admin/dashboard" },
  { label: "Posts", icon: Article, path: "/admin/posts" },
  { label: "Reports", icon: Flag, path: "/admin/reports" },
  { label: "Audit Logs", icon: History, path: "/admin/audit-logs" },
  { label: "Templates", icon: Style, path: "/admin/templates" },
  { label: "Categories", icon: Category, path: "/admin/categories" },
  { label: "Users", icon: ManageAccounts, path: "/admin/users" },
];

export default function AdminLayout() {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { darkMode, toggleTheme } = useThemeMode();

  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <CssBaseline />
      {/* Sidebar */}
      <Box
        sx={{
          width: sidebarOpen ? DRAWER_WIDTH : DRAWER_WIDTH_COLLAPSED,
          flexShrink: 0,
          borderRight: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
          bgcolor: "background.paper",
          display: "flex",
          flexDirection: "column",
          transition: theme.transitions.create("width", {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
          overflow: "hidden",
          position: { xs: "fixed", lg: "relative" },
          zIndex: { xs: theme.zIndex.drawer + 1, lg: "auto" },
          height: "100vh",
        }}
      >
        {/* Header */}
        <Box
          sx={{
            p: theme.spacing(2.5),
            display: "flex",
            alignItems: "center",
            justifyContent: sidebarOpen ? "space-between" : "center",
            minHeight: 64,
          }}
        >
          {sidebarOpen && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: 2,
                  background: theme.customGradients.primary,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <AdminPanelSettings sx={{ color: "#fff", fontSize: 20 }} />
              </Box>
              <Box
                sx={{
                  fontWeight: 700,
                  fontSize: "1.25rem",
                  background: theme.customGradients.primary,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Admin
              </Box>
            </Box>
          )}
          <Box
            onClick={() => setSidebarOpen(!sidebarOpen)}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 32,
              height: 32,
              borderRadius: 1,
              cursor: "pointer",
              color: "text.secondary",
              transition: "all 0.2s",
              "&:hover": {
                color: "text.primary",
                bgcolor: alpha(theme.palette.divider, 0.5),
              },
            }}
          >
            {sidebarOpen ? <ChevronLeft /> : <MenuIcon />}
          </Box>
        </Box>

        {/* Navigation */}
        <Box sx={{ flex: 1, px: sidebarOpen ? 2 : 1.5, py: 1 }}>
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Box
                key={item.path}
                onClick={() => navigate(item.path)}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: sidebarOpen ? 2 : 0,
                  justifyContent: sidebarOpen ? "flex-start" : "center",
                  px: sidebarOpen ? 2 : 0,
                  py: 1.5,
                  mb: 0.5,
                  borderRadius: 2,
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  color: isActive
                    ? theme.palette.primary.main
                    : "text.secondary",
                  bgcolor: isActive
                    ? alpha(theme.palette.primary.main, 0.08)
                    : "transparent",
                  "&:hover": {
                    bgcolor: isActive
                      ? alpha(theme.palette.primary.main, 0.12)
                      : alpha(theme.palette.divider, 0.5),
                    color: isActive
                      ? theme.palette.primary.main
                      : "text.primary",
                  },
                }}
              >
                <Icon sx={{ fontSize: 22, flexShrink: 0 }} />
                {sidebarOpen && (
                  <Box
                    sx={{
                      fontWeight: isActive ? 600 : 500,
                      fontSize: "0.9rem",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.label}
                  </Box>
                )}
              </Box>
            );
          })}
        </Box>

        {/* User Profile */}
        <Box sx={{ p: sidebarOpen ? 2 : 1.5, pb: 3 }}>
          <Tooltip
            title={
              <Box sx={{ p: 1 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                  Admin Panel Access
                </Typography>
                <Divider sx={{ mb: 1 }} />
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 0.5 }}>
                  <Email sx={{ fontSize: 14 }} />
                  <Typography variant="caption">{user?.email || "No email"}</Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 0.5 }}>
                  <Shield sx={{ fontSize: 14 }} />
                  <Typography variant="caption">Role: <strong>{user?.role || "admin"}</strong></Typography>
                </Box>
                {user?.profile?.name && (
                  <Typography variant="caption">{user.profile.name}</Typography>
                )}
              </Box>
            }
            arrow
            placement="right"
          >
            <Box
              sx={{
                p: sidebarOpen ? 2 : 1.5,
                borderRadius: 3,
                bgcolor: alpha(theme.palette.primary.main, 0.05),
                border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                display: "flex",
                alignItems: "center",
                gap: sidebarOpen ? 1.5 : 0,
                justifyContent: sidebarOpen ? "flex-start" : "center",
                flexDirection: sidebarOpen ? "row" : "column",
                cursor: "pointer",
                transition: "all 0.2s",
                "&:hover": {
                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                },
              }}
            >
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: theme.customGradients.primary,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: "0.9rem",
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                {user?.profile?.name?.charAt(0) || user?.email?.charAt(0) || "A"}
              </Box>
              {sidebarOpen && (
                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Box
                    sx={{
                      fontWeight: 600,
                      fontSize: "0.85rem",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {user?.profile?.name || user?.email || "Admin"}
                  </Box>
                  <Box
                    sx={{
                      fontSize: "0.75rem",
                      color: "text.secondary",
                      textTransform: "capitalize",
                    }}
                  >
                    {user?.role || "admin"}
                  </Box>
                </Box>
              )}
            </Box>
          </Tooltip>

          <Box
            onClick={toggleTheme}
            sx={{
              mt: 1.5,
              display: "flex",
              alignItems: "center",
              justifyContent: sidebarOpen ? "flex-start" : "center",
              gap: sidebarOpen ? 1.5 : 0,
              px: sidebarOpen ? 2 : 1,
              py: 1.25,
              borderRadius: 2,
              cursor: "pointer",
              color: "text.secondary",
              transition: "all 0.2s",
              "&:hover": {
                bgcolor: alpha(theme.palette.divider, 0.5),
                color: "text.primary",
              },
            }}
          >
            {darkMode ? (
              <LightMode sx={{ fontSize: 20, flexShrink: 0 }} />
            ) : (
              <DarkMode sx={{ fontSize: 20, flexShrink: 0 }} />
            )}
            {sidebarOpen && (
              <Box sx={{ fontWeight: 600, fontSize: "0.85rem" }}>
                {darkMode ? "Light Mode" : "Dark Mode"}
              </Box>
            )}
          </Box>

          <Box
            onClick={handleLogout}
            sx={{
              mt: 1.5,
              display: "flex",
              alignItems: "center",
              justifyContent: sidebarOpen ? "flex-start" : "center",
              gap: sidebarOpen ? 1.5 : 0,
              px: sidebarOpen ? 2 : 1,
              py: 1.25,
              borderRadius: 2,
              cursor: "pointer",
              color: "error.main",
              transition: "all 0.2s",
              "&:hover": {
                bgcolor: alpha(theme.palette.error.main, 0.1),
              },
            }}
          >
            <Logout sx={{ fontSize: 20, flexShrink: 0 }} />
            {sidebarOpen && (
              <Box sx={{ fontWeight: 600, fontSize: "0.85rem" }}>Sign Out</Box>
            )}
          </Box>
        </Box>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, md: 3, lg: 4 },
          bgcolor: "background.default",
          minHeight: "100vh",
          overflow: "auto",
          ml: { xs: 0, lg: 0 },
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}
