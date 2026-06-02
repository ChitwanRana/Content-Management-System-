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
  },
  {
    label: "My Content",
    icon: <Article />,
    path: "/app/my-content",
  },
  {
    label: "My Drafts",
    icon: <EditNote />,
    path: "/app/drafts",
  },
  {
    label: "Feed",
    icon: <Public />,
    path: "/app/feed",
  },
  {
    label: "Categories",
    icon: <Category />,
    path: "/app/categories",
  },
  {
    label: "Media Library",
    icon: <PermMedia />,
    path: "/app/media",
  },
  {
    label: "Notifications",
    icon: <Notifications />,
    path: "/app/notifications",
    showBadge: true,
  },
  {
    label: "Profile",
    icon: <Person />,
    path: "/app/profile",
  },
  {
    label: "Settings",
    icon: <Settings />,
    path: "/app/settings",
  },
];

export default function Sidebar({
  open,
  onToggle,
}: SidebarProps) {
  const location = useLocation();

  const { unreadCount } =
    useNotifications();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: open
          ? drawerWidth
          : collapsedWidth,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: open
            ? drawerWidth
            : collapsedWidth,

          transition:
            "width 0.2s ease",

          overflowX: "hidden",

          boxSizing:
            "border-box",
        },
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: open
            ? "flex-end"
            : "center",
        }}
      >
        <IconButton
          onClick={onToggle}
        >
          {open ? (
            <ChevronLeft />
          ) : (
            <ChevronRight />
          )}
        </IconButton>
      </Toolbar>

      <Divider />

      <List>
        {menuItems.map(
          (item) => (
            <ListItemButton
              key={item.path}
              component={Link}
              to={item.path}
              selected={
                location.pathname ===
                item.path
              }
            >
              <ListItemIcon>
                {item.icon}
              </ListItemIcon>

              {open && (
                <Box
                  sx={{
                    display: "flex",
                    alignItems:
                      "center",
                    justifyContent:
                      "space-between",
                    width: "100%",
                  }}
                >
                  <ListItemText
                    primary={
                      item.label
                    }
                  />

                  {item.showBadge &&
                    unreadCount >
                      0 && (
                      <Chip
                        label={
                          unreadCount
                        }
                        size="small"
                        color="primary"
                      />
                    )}
                </Box>
              )}
            </ListItemButton>
          ),
        )}
      </List>

      <Box flexGrow={1} />
    </Drawer>
  );
}