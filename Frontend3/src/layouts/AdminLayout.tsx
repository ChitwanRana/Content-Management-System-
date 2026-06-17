import { Box, CssBaseline, useTheme, alpha, Tooltip, Typography } from "@mui/material";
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
} from "@mui/icons-material";

import { useAuth } from "../context/AuthContext";
import { useThemeMode } from "../context/ThemeContext";

const DRAWER_WIDTH = 260;
const DRAWER_WIDTH_COLLAPSED = 72;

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
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
      <CssBaseline />
      {/* Sidebar */}
      <Box
        sx={{
          width: sidebarOpen ? DRAWER_WIDTH : DRAWER_WIDTH_COLLAPSED,
          flexShrink: 0,
          bgcolor: darkMode ? "background.paper" : "#fafafa",
          borderRight: `1px solid ${theme.palette.divider}`,
          display: "flex",
          flexDirection: "column",
          height: "100vh",
          position: "fixed",
          left: 0,
          top: 0,
          transition: theme.transitions.create("width", {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.shorter,
          }),
          zIndex: 1200,
        }}
      >
        {/* Header */}
        <Box
          sx={{
            p: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: sidebarOpen ? "space-between" : "center",
            minHeight: 64,
            borderBottom: `1px solid ${theme.palette.divider}`,
          }}
        >
          {sidebarOpen && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: 1.5,
                  bgcolor: theme.palette.primary.main,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <AdminPanelSettings sx={{ color: "#fff", fontSize: 18 }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700, color: "text.primary" }}>
                Admin
              </Typography>
            </Box>
          )}
          <Box
            onClick={() => setSidebarOpen(!sidebarOpen)}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 28,
              height: 28,
              borderRadius: 1,
              cursor: "pointer",
              color: "text.secondary",
              transition: "all 0.15s ease",
              "&:hover": {
                color: "text.primary",
                bgcolor: alpha(theme.palette.primary.main, 0.08),
              },
            }}
          >
            {sidebarOpen ? <ChevronLeft fontSize="small" /> : <MenuIcon fontSize="small" />}
          </Box>
        </Box>

        {/* Navigation */}
        <Box
          sx={{
            flex: 1,
            overflowY: "auto",
            overflowX: "hidden",
            px: 1.5,
            py: 1,
            "&::-webkit-scrollbar": {
              width: 4,
            },
            "&::-webkit-scrollbar-track": {
              background: "transparent",
            },
            "&::-webkit-scrollbar-thumb": {
              borderRadius: 2,
              bgcolor: alpha(theme.palette.primary.main, 0.2),
            },
          }}
        >
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Tooltip
                key={item.path}
                title={!sidebarOpen ? item.label : ""}
                placement="right"
                arrow
                disableHoverListener={sidebarOpen}
              >
                <Box
                  onClick={() => navigate(item.path)}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: sidebarOpen ? 1.5 : 0,
                    justifyContent: sidebarOpen ? "flex-start" : "center",
                    px: sidebarOpen ? 1.5 : 0,
                    py: 1,
                    mb: 0.25,
                    borderRadius: 1.5,
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                    color: isActive ? theme.palette.primary.main : "text.secondary",
                    bgcolor: isActive ? alpha(theme.palette.primary.main, 0.08) : "transparent",
                    fontWeight: isActive ? 600 : 500,
                    "&:hover": {
                      bgcolor: isActive
                        ? alpha(theme.palette.primary.main, 0.12)
                        : alpha(theme.palette.text.primary, 0.04),
                      color: isActive ? theme.palette.primary.main : "text.primary",
                    },
                  }}
                >
                  <Icon sx={{ fontSize: 20, flexShrink: 0 }} />
                  {sidebarOpen && (
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: "inherit",
                        whiteSpace: "nowrap",
                        fontSize: "0.875rem",
                      }}
                    >
                      {item.label}
                    </Typography>
                  )}
                </Box>
              </Tooltip>
            );
          })}
        </Box>

        {/* Bottom Section */}
        <Box
          sx={{
            p: 1.5,
            borderTop: `1px solid ${theme.palette.divider}`,
          }}
        >
          {/* Theme Toggle */}
          <Tooltip title={!sidebarOpen ? (darkMode ? "Light Mode" : "Dark Mode") : ""} placement="right" arrow>
            <Box
              onClick={toggleTheme}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: sidebarOpen ? "flex-start" : "center",
                gap: sidebarOpen ? 1.5 : 0,
                px: sidebarOpen ? 1.5 : 0,
                py: 1,
                borderRadius: 1.5,
                cursor: "pointer",
                color: "text.secondary",
                transition: "all 0.15s ease",
                "&:hover": {
                  bgcolor: alpha(theme.palette.text.primary, 0.04),
                  color: "text.primary",
                },
              }}
            >
              {darkMode ? <LightMode sx={{ fontSize: 20 }} /> : <DarkMode sx={{ fontSize: 20 }} />}
              {sidebarOpen && (
                <Typography variant="body2" sx={{ fontWeight: 500, fontSize: "0.875rem" }}>
                  {darkMode ? "Light Mode" : "Dark Mode"}
                </Typography>
              )}
            </Box>
          </Tooltip>

          {/* Logout */}
          <Tooltip title={!sidebarOpen ? "Sign Out" : ""} placement="right" arrow>
            <Box
              onClick={handleLogout}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: sidebarOpen ? "flex-start" : "center",
                gap: sidebarOpen ? 1.5 : 0,
                px: sidebarOpen ? 1.5 : 0,
                py: 1,
                borderRadius: 1.5,
                cursor: "pointer",
                color: "text.secondary",
                transition: "all 0.15s ease",
                "&:hover": {
                  bgcolor: alpha(theme.palette.error.main, 0.08),
                  color: "error.main",
                },
              }}
            >
              <Logout sx={{ fontSize: 20 }} />
              {sidebarOpen && (
                <Typography variant="body2" sx={{ fontWeight: 500, fontSize: "0.875rem" }}>
                  Sign Out
                </Typography>
              )}
            </Box>
          </Tooltip>

          {/* User Profile */}
          <Tooltip
            title={
              !sidebarOpen
                ? ""
                : (
                  <Box sx={{ px: 0.5 }}>
                    <Typography variant="caption" sx={{ fontWeight: 600, display: "block" }}>
                      {user?.profile?.name || "Admin User"}
                    </Typography>
                    <Typography variant="caption" sx={{ opacity: 0.7, display: "block" }}>
                      {user?.email}
                    </Typography>
                    <Typography variant="caption" sx={{ opacity: 0.7 }}>
                      Role: {user?.role || "admin"}
                    </Typography>
                  </Box>
                )
            }
            placement="right"
            arrow
            disableHoverListener={!sidebarOpen}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: sidebarOpen ? 1.5 : 0,
                justifyContent: sidebarOpen ? "flex-start" : "center",
                px: sidebarOpen ? 1.5 : 0,
                py: 1,
                mt: 1,
                borderRadius: 1.5,
                bgcolor: alpha(theme.palette.primary.main, 0.06),
                border: `1px solid ${alpha(theme.palette.primary.main, 0.12)}`,
                transition: "all 0.15s ease",
                cursor: "pointer",
                "&:hover": {
                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                },
              }}
            >
              <Box
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  bgcolor: theme.palette.primary.main,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                {user?.profile?.name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || "A"}
              </Box>
              {sidebarOpen && (
                <Box sx={{ minWidth: 0, flex: 1, overflow: "hidden" }}>
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: 600,
                      fontSize: "0.8125rem",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {user?.profile?.name || "Admin User"}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      fontSize: "0.6875rem",
                      color: "text.secondary",
                      textTransform: "capitalize",
                      display: "block",
                    }}
                  >
                    {user?.role || "admin"}
                  </Typography>
                </Box>
              )}
            </Box>
          </Tooltip>
        </Box>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          ml: sidebarOpen ? `${DRAWER_WIDTH}px` : `${DRAWER_WIDTH_COLLAPSED}px`,
          transition: theme.transitions.create("margin-left", {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.shorter,
          }),
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Box
          sx={{
            flex: 1,
            p: { xs: 2, sm: 3 },
            maxWidth: 1400,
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