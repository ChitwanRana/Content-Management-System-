import {
  Box,
  alpha,
  useTheme,
} from "@mui/material";

import {
  DashboardCustomize,
  Article,
  EditNote,
  Public,
  Category,
  PermMedia,
  Notifications,
  Person,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "@mui/icons-material";

import { Link, useLocation } from "react-router-dom";

import { useNotifications } from "../../context/NotificationContext";

interface SidebarProps {
  open: boolean;
  onToggle: () => void;
}

const drawerWidth = 240;
const collapsedWidth = 64;

const menuItems = [
  {
    label: "Workspace",
    icon: DashboardCustomize,
    path: "/app/workspace",
  },
  {
    label: "My Content",
    icon: Article,
    path: "/app/my-content",
  },
  {
    label: "My Drafts",
    icon: EditNote,
    path: "/app/drafts",
  },
  {
    label: "Feed",
    icon: Public,
    path: "/app/feed",
  },
  {
    label: "Discover",
    icon: Category,
    path: "/app/categories",
  },
  {
    label: "Media Library",
    icon: PermMedia,
    path: "/app/media",
  },
  {
    label: "Notifications",
    icon: Notifications,
    path: "/app/notifications",
    showBadge: true,
  },
  {
    label: "Profile",
    icon: Person,
    path: "/app/profile",
  },
  {
    label: "Settings",
    icon: Settings,
    path: "/app/settings",
  },
];

export default function Sidebar({
  open,
  onToggle,
}: SidebarProps) {
  const location = useLocation();
  const theme = useTheme();
  const { unreadCount } = useNotifications();

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <Box
      sx={{
        width: open ? drawerWidth : collapsedWidth,
        flexShrink: 0,
        position: "fixed",
        top: 0,
        left: 0,
        height: "100vh",
        zIndex: 1200,
        transition: theme.transitions.create("width", {
          easing: theme.transitions.easing.sharp,
          duration: 200,
        }),
      }}
    >
      <Box
        sx={{
          width: open ? drawerWidth : collapsedWidth,
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          bgcolor: theme.palette.mode === "dark" ? "background.paper" : "#ffffff",
          borderRight: `1px solid ${alpha("#e2e8f0", 0.5)}`,
          transition: theme.transitions.create("width", {
            easing: theme.transitions.easing.sharp,
            duration: 200,
          }),
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* Header / Toggle */}
        <Box
          sx={{
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: open ? "flex-end" : "center",
            px: open ? 2 : 0,
            borderBottom: `1px solid ${alpha("#e2e8f0", 0.3)}`,
          }}
        >
          <Box
            onClick={onToggle}
            sx={{
              width: 32,
              height: 32,
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "text.secondary",
              transition: "all 0.15s ease",
              "&:hover": {
                bgcolor: alpha("#2563eb", 0.08),
                color: "text.primary",
              },
            }}
          >
            {open ? (
              <ChevronLeft sx={{ fontSize: 20 }} />
            ) : (
              <ChevronRight sx={{ fontSize: 20 }} />
            )}
          </Box>
        </Box>

        {/* Navigation */}
        <Box
          sx={{
            flex: 1,
            overflowY: "auto",
            overflowX: "hidden",
            py: 1.5,
            px: open ? 1.5 : 1,
            "&::-webkit-scrollbar": {
              width: 4,
            },
            "&::-webkit-scrollbar-track": {
              background: "transparent",
            },
            "&::-webkit-scrollbar-thumb": {
              borderRadius: 2,
              bgcolor: alpha("#2563eb", 0.15),
            },
          }}
        >
          {menuItems.map((item) => {
            const active = isActive(item.path);
            const Icon = item.icon;

            return (
              <Box
                key={item.path}
                component={Link}
                to={item.path}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: open ? 1.25 : 0,
                  justifyContent: open ? "flex-start" : "center",
                  px: open ? 1.5 : 0,
                  py: 1,
                  mb: 0.25,
                  borderRadius: 1.5,
                  textDecoration: "none",
                  color: active ? theme.palette.primary.main : "text.secondary",
                  bgcolor: active ? alpha("#2563eb", 0.08) : "transparent",
                  fontWeight: active ? 600 : 500,
                  fontSize: "0.8125rem",
                  transition: "all 0.15s ease",
                  position: "relative",
                  "&:hover": {
                    bgcolor: active
                      ? alpha("#2563eb", 0.1)
                      : alpha("#0f172a", 0.04),
                    color: active ? theme.palette.primary.main : "text.primary",
                  },
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon sx={{ fontSize: 20 }} />
                  {item.showBadge && unreadCount > 0 && (
                    <Box
                      sx={{
                        position: "absolute",
                        top: -3,
                        right: -3,
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        bgcolor: theme.palette.error.main,
                        color: "#fff",
                        fontSize: "0.6rem",
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: `1.5px solid ${theme.palette.background.paper}`,
                      }}
                    >
                      {unreadCount > 9 ? "9+" : unreadCount}
                    </Box>
                  )}
                </Box>

                {open && (
                  <Box sx={{ whiteSpace: "nowrap", overflow: "hidden", fontWeight: "inherit" }}>
                    {item.label}
                  </Box>
                )}

                {active && open && (
                  <Box
                    sx={{
                      ml: "auto",
                      width: 4,
                      height: 4,
                      borderRadius: "50%",
                      bgcolor: theme.palette.primary.main,
                    }}
                  />
                )}
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}