import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Toolbar,
  Divider,
  Box,
  Typography,
  useTheme,
} from "@mui/material";

import {
  ChevronLeft,
  ChevronRight,
  Dashboard,
  People,
  Article,
  Flag,
  History,
  AdminPanelSettings,
  Logout,
} from "@mui/icons-material";

import { Link, useLocation, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

interface AdminSidebarProps {
  open: boolean;
  onToggle: () => void;
}

const drawerWidth = 280;
const collapsedWidth = 80;

const menuItems = [
  {
    label: "Dashboard",
    icon: <Dashboard />,
    path: "/admin/dashboard",
  },
  {
    label: "Authors",
    icon: <People />,
    path: "/admin/authors",
  },
  {
    label: "Posts",
    icon: <Article />,
    path: "/admin/posts",
  },
  {
    label: "Reports",
    icon: <Flag />,
    path: "/admin/reports",
  },
  {
    label: "Audit Logs",
    icon: <History />,
    path: "/admin/audit-logs",
  },
];

export default function AdminSidebar({
  open,
  onToggle,
}: AdminSidebarProps) {
  const location = useLocation();
  const theme = useTheme();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login");
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: open ? drawerWidth : collapsedWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: open ? drawerWidth : collapsedWidth,
          transition: "width 0.3s ease",
          overflowX: "hidden",
          boxSizing: "border-box",
          background: theme.palette.background.paper,
          borderRight: `1px solid ${theme.palette.divider}`,
        },
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: open ? "space-between" : "center",
          px: 2,
          minHeight: "72px",
        }}
      >
        {open && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <AdminPanelSettings
              sx={{
                color: theme.palette.primary.main,
                fontSize: 28,
              }}
            />
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                background: theme.customGradients.primary,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Admin Panel
            </Typography>
          </Box>
        )}
        <IconButton onClick={onToggle} size="small">
          {open ? <ChevronLeft /> : <ChevronRight />}
        </IconButton>
      </Toolbar>

      <Divider />

      <List sx={{ px: 1, py: 2 }}>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItemButton
              key={item.path}
              component={Link}
              to={item.path}
              selected={isActive}
              sx={{
                borderRadius: 2,
                mb: 0.5,
                "&.Mui-selected": {
                  background: theme.customGradients.primary,
                  color: "#fff",
                  "& .MuiListItemIcon-root": {
                    color: "#fff",
                  },
                  "&:hover": {
                    background: theme.customGradients.primary,
                  },
                },
                "&:hover": {
                  background: theme.palette.action.hover,
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: open ? 44 : 36,
                  color: isActive
                    ? "#fff"
                    : theme.palette.text.primary,
                }}
              >
                {item.icon}
              </ListItemIcon>
              {open && <ListItemText primary={item.label} />}
            </ListItemButton>
          );
        })}
      </List>

      <Box flexGrow={1} />

      <Divider />

      <List sx={{ px: 1, py: 1 }}>
        <ListItemButton
          onClick={handleLogout}
          sx={{
            borderRadius: 2,
            "&:hover": {
              background: theme.palette.error.light,
              color: theme.palette.error.main,
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: open ? 44 : 36 }}>
            <Logout />
          </ListItemIcon>
          {open && <ListItemText primary="Logout" />}
        </ListItemButton>
      </List>
    </Drawer>
  );
}