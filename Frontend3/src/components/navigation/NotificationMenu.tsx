import {
  Badge,
  Button,
  Divider,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Menu,
  Stack,
  Typography,
  Box,
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { formatDistanceToNow } from "date-fns";
import { useNotifications } from "../../context/NotificationContext";
import { handleNotificationNavigation } from "../../services/notificationNavigation";
export default function NotificationMenu() {
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const { notifications, unreadCount, markAsRead, markAllAsRead } =
    useNotifications();

  return (
    <>
      <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
        <Badge
          badgeContent={unreadCount > 10 ? "10+" : unreadCount}
          color="error"
        >
          <NotificationsIcon />
        </Badge>
      </IconButton>

      <Menu
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{
            px: 2,
            py: 1,
          }}
        >
          <Typography fontWeight={600}>Notifications</Typography>

          {unreadCount > 0 && (
            <Button size="small" onClick={() => markAllAsRead()}>
              Mark All Read
            </Button>
          )}
        </Stack>

        <Divider />

        <List
          sx={{
            width: 380,
            maxHeight: 450,
            overflowY: "auto",
          }}
        >
          {notifications.length === 0 && (
            <Typography
              sx={{
                p: 3,
                textAlign: "center",
              }}
            >
              No notifications
            </Typography>
          )}

          {notifications.slice(0, 10).map((notification) => (
            <ListItemButton
              key={notification.id}
              onClick={async () => {
                console.log("CLICKED NOTIFICATION", notification.id);

                await markAsRead(notification.id);

                console.log("AFTER MARK READ");

                handleNotificationNavigation(notification, navigate);

                setAnchorEl(null);
              }}
            >
              <ListItemText
                primary={
                  <Stack direction="row" spacing={1} alignItems="center">
                    {!notification.is_read && (
                      <Box
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          bgcolor: "primary.main",
                        }}
                      />
                    )}

                    <Typography fontWeight={notification.is_read ? 400 : 700}>
                      {notification.title}
                    </Typography>
                  </Stack>
                }
                secondary={
                  <>
                    <Typography variant="body2" color="text.secondary">
                      {notification.message}
                    </Typography>

                    <Typography variant="caption" color="text.secondary">
                      {formatDistanceToNow(new Date(notification.created_at), {
                        addSuffix: true,
                      })}
                    </Typography>
                  </>
                }
              />
            </ListItemButton>
          ))}
        </List>

        <Divider />

        <Button
          fullWidth
          onClick={() => {
            navigate("/app/notifications");

            setAnchorEl(null);
          }}
        >
          View All Notifications
        </Button>
      </Menu>
    </>
  );
}
