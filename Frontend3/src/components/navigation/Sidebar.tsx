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
  Chip,
  Typography,
} from "@mui/material";

import {
  ChevronLeft,
  ChevronRight,
  DashboardCustomize,
  Article,
  EditNote,
  Public,
  Category,
  PermMedia,
  Notifications,
  Person,
  Settings,
} from "@mui/icons-material";

import { Link, useLocation } from "react-router-dom";

import { useNotifications } from "../../context/NotificationContext";

import { motion } from "framer-motion";

interface SidebarProps {
  open: boolean;
  onToggle: () => void;
}

const drawerWidth = 260;

const collapsedWidth = 72;

const menuItems = [
  {
    label: "Workspace",
    icon: <DashboardCustomize />,
    path: "/app/workspace",
    color: "#3b82f6",
  },
  {
    label: "My Content",
    icon: <Article />,
    path: "/app/my-content",
    color: "#10b981",
  },
  {
    label: "My Drafts",
    icon: <EditNote />,
    path: "/app/drafts",
    color: "#8b5cf6",
  },
  {
    label: "Feed",
    icon: <Public />,
    path: "/app/feed",
    color: "#f59e0b",
  },
  {
    label: "Categories",
    icon: <Category />,
    path: "/app/categories",
    color: "#ec4899",
  },
  {
    label: "Media Library",
    icon: <PermMedia />,
    path: "/app/media",
    color: "#14b8a6",
  },
  {
    label: "Notifications",
    icon: <Notifications />,
    path: "/app/notifications",
    color: "#f97316",
    showBadge: true,
  },
  {
    label: "Profile",
    icon: <Person />,
    path: "/app/profile",
    color: "#6366f1",
  },
  {
    label: "Settings",
    icon: <Settings />,
    path: "/app/settings",
    color: "#78716c",
  },
];

export default function Sidebar({
  open,
  onToggle,
}: SidebarProps) {
  const location = useLocation();

  const { unreadCount } = useNotifications();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: open ? drawerWidth : collapsedWidth,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: open ? drawerWidth : collapsedWidth,

          transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1)",

          overflowX: "hidden",

          boxSizing: "border-box",

          borderRight: (theme) =>
            `1px solid ${theme.palette.divider}`,

          background: (theme) =>
            theme.palette.mode === "dark"
              ? "rgba(15, 23, 42, 0.9)"
              : "rgba(255, 255, 255, 0.95)",

          backdropFilter: "blur(10px)",
        },
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: open ? "flex-end" : "center",
          px: 1,
        }}
      >
        <IconButton
          onClick={onToggle}
          sx={{
            borderRadius: 2,
            "&:hover": {
              background: "primary.main10",
            },
          }}
        >
          {open ? <ChevronLeft /> : <ChevronRight />}
        </IconButton>
      </Toolbar>

      <Divider />

      <List sx={{ px: 1, py: 2 }}>
        {menuItems.map((item, index) => {
          const isSelected =
            location.pathname === item.path;

          return (
            <motion.div
              key={item.path}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <ListItemButton
                component={Link}
                to={item.path}
                selected={isSelected}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  minHeight: 48,
                  background: isSelected
                    ? `${item.color}15`
                    : "transparent",
                  borderLeft: isSelected
                    ? `3px solid ${item.color}`
                    : "3px solid transparent",
                  "&:hover": {
                    background: `${item.color}10`,
                  },
                  "&.Mui-selected": {
                    background: `${item.color}15`,
                    "&:hover": {
                      background: `${item.color}20`,
                    },
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    color: isSelected
                      ? item.color
                      : "text.secondary",
                    minWidth: 40,
                  }}
                >
                  {item.icon}
                </ListItemIcon>

                {open && (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: "100%",
                    }}
                  >
                    <ListItemText
                      primary={
                        <Typography
                          fontWeight={isSelected ? 600 : 400}
                          sx={{
                            color: isSelected
                              ? item.color
                              : "text.primary",
                          }}
                        >
                          {item.label}
                        </Typography>
                      }
                    />

                    {item.showBadge &&
                      unreadCount > 0 && (
                        <Chip
                          label={unreadCount}
                          size="small"
                          sx={{
                            background: item.color,
                            color: "white",
                            height: 20,
                            minWidth: 24,
                            fontWeight: 600,
                          }}
                        />
                      )}
                  </Box>
                )}
              </ListItemButton>
            </motion.div>
          );
        })}
      </List>

      <Box flexGrow={1} />

      {open && (
        <Box sx={{ p: 2, borderTop: (theme) => `1px solid ${theme.palette.divider}` }}>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: "block", textAlign: "center" }}
          >
            CMS Platform v1.0
          </Typography>
        </Box>
      )}
    </Drawer>
  );
}