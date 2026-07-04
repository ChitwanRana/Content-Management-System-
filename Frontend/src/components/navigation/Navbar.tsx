import {
  AppBar,
  Toolbar,
  Box,
  alpha,
  useTheme,
  InputBase,
  Breadcrumbs,
  Typography,
  IconButton,
  Tooltip,
} from "@mui/material";
import {
  Search,
  Add,
  NavigateNext,
} from "@mui/icons-material";
import { Link, useLocation, useNavigate } from "react-router-dom";

import NotificationMenu from "./NotificationMenu";
import ProfileMenu from "./ProfileMenu";
import ThemeToggle from "../../theme/ThemeToggle";
import Logo from "../ui/Logo";

const routeLabels: Record<string, string> = {
  workspace: "Workspace",
  editor: "Post Editor",
  "my-content": "My Content",
  drafts: "Drafts",
  feed: "Feed",
  categories: "Categories",
  media: "Media Library",
  notifications: "Notifications",
  profile: "Profile",
  settings: "Settings",
  posts: "Post Detail",
};

function getBreadcrumbs(pathname: string) {
  const parts = pathname.replace(/^\/app\/?/, "").split("/").filter(Boolean);
  const crumbs: { label: string; path: string }[] = [
    { label: "Home", path: "/app/workspace" },
  ];

  let currentPath = "/app";
  for (const part of parts) {
    currentPath += `/${part}`;
    crumbs.push({
      label: routeLabels[part] ?? part.charAt(0).toUpperCase() + part.slice(1),
      path: currentPath,
    });
  }

  return crumbs;
}

export default function Navbar() {
  const theme = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const breadcrumbs = getBreadcrumbs(location.pathname);
  const isEditor = location.pathname.includes("/editor");

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: alpha(theme.palette.background.paper, 0.75),
        backdropFilter: "blur(16px)",
        borderBottom: `1px solid ${alpha(theme.palette.divider, 0.6)}`,
        height: 64,
        zIndex: 1100,
      }}
    >
      <Toolbar
        sx={{
          minHeight: "64px !important",
          px: { xs: 2, md: 3 },
          gap: 2,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {/* Left: Logo + Breadcrumbs */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1, md: 3 },
            minWidth: 0,
            flex: 1,
          }}
        >
          <Box
            sx={{ display: { xs: "none", md: "flex" }, flexShrink: 0 }}
            component={Link}
            to="/app/workspace"
            style={{ textDecoration: "none" }}
          >
            <Logo size={28} />
          </Box>

          <Breadcrumbs
            separator={<NavigateNext sx={{ fontSize: 16, color: "text.disabled" }} />}
            sx={{
              display: { xs: "none", sm: "flex" },
              "& .MuiBreadcrumbs-li": { fontSize: "0.8125rem" },
            }}
          >
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return isLast ? (
                <Typography
                  key={crumb.path}
                  variant="body2"
                  sx={{ fontWeight: 600, color: "text.primary" }}
                >
                  {crumb.label}
                </Typography>
              ) : (
                <Typography
                  key={crumb.path}
                  component={Link}
                  to={crumb.path}
                  variant="body2"
                  sx={{
                    color: "text.secondary",
                    textDecoration: "none",
                    transition: "color 0.2s",
                    "&:hover": { color: "primary.main" },
                  }}
                >
                  {crumb.label}
                </Typography>
              );
            })}
          </Breadcrumbs>
        </Box>

        {/* Center: Search */}
        <Box
          sx={{
            display: { xs: "none", lg: "flex" },
            alignItems: "center",
            flex: 1,
            maxWidth: 400,
            px: 2,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              width: "100%",
              px: 2,
              py: 0.75,
              borderRadius: 2.5,
              bgcolor: alpha(theme.palette.background.default, 0.6),
              border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
              transition: "all 0.25s ease",
              "&:focus-within": {
                borderColor: alpha(theme.palette.primary.main, 0.5),
                boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, 0.1)}`,
              },
            }}
          >
            <Search sx={{ fontSize: 18, color: "text.disabled", mr: 1 }} />
            <InputBase
              placeholder="Search content..."
              sx={{
                flex: 1,
                fontSize: "0.875rem",
                "& input::placeholder": { color: "text.disabled", opacity: 1 },
              }}
              inputProps={{ "aria-label": "Search content" }}
            />
          </Box>
        </Box>

        {/* Right: Actions */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, flexShrink: 0 }}>
          {!isEditor && (
            <Tooltip title="Create new post" arrow>
              <IconButton
                size="small"
                onClick={() => navigate("/app/workspace")}
                sx={{
                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                  color: "primary.main",
                  border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                  "&:hover": {
                    bgcolor: alpha(theme.palette.primary.main, 0.18),
                  },
                }}
              >
                <Add sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>
          )}
          <ThemeToggle />
          <NotificationMenu />
          <ProfileMenu />
        </Box>
      </Toolbar>
    </AppBar>
  );
}
