import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  alpha,
} from "@mui/material";
import {
  Notifications as NotificationsIcon,
  MarkEmailRead,
} from "@mui/icons-material";
import { formatDistanceToNow } from "date-fns";
import { useNavigate } from "react-router-dom";
import { useNotifications } from "../../context/NotificationContext";
import { handleNotificationNavigation } from "../../services/notificationNavigation";

export default function NotificationsPage() {
  const navigate = useNavigate();
  const { notifications, markAllAsRead } = useNotifications();

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  return (
    <Box>
      <Box sx={{ mb: 3, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 2 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
            Notifications
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount !== 1 ? "s" : ""}` : "You're all caught up"}
          </Typography>
        </Box>
        {unreadCount > 0 && (
          <Button
            variant="contained"
            size="small"
            startIcon={<MarkEmailRead sx={{ fontSize: 18 }} />}
            onClick={() => markAllAsRead()}
          >
            Mark All Read
          </Button>
        )}
      </Box>

      {notifications.length === 0 ? (
        <Card sx={{ borderRadius: 2 }}>
          <CardContent sx={{ p: 6, textAlign: "center" }}>
            <NotificationsIcon sx={{ fontSize: 48, color: "text.secondary", mb: 1.5 }} />
            <Typography variant="h6" color="text.secondary" sx={{ mb: 0.5 }}>
              No notifications
            </Typography>
            <Typography variant="body2" color="text.secondary">
              New notifications will appear here
            </Typography>
          </CardContent>
        </Card>
      ) : (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
          {notifications.map((notification) => (
            <Card
              key={notification.id}
              sx={{
                borderRadius: 2,
                border: "1px solid",
                borderColor: notification.is_read ? "divider" : alpha("#2563eb", 0.2),
                bgcolor: notification.is_read ? "background.paper" : alpha("#2563eb", 0.03),
                cursor: "pointer",
                transition: "all 0.15s ease",
                "&:hover": {
                  borderColor: alpha("#2563eb", 0.3),
                },
              }}
              onClick={() => handleNotificationNavigation(notification, navigate)}
            >
              <CardContent sx={{ p: 2 }}>
                <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5 }}>
                  {!notification.is_read && (
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        bgcolor: "primary.main",
                        mt: 0.75,
                        flexShrink: 0,
                      }}
                    />
                  )}
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 0.5 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {notification.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {formatDistanceToNow(new Date(notification.created_at), {
                          addSuffix: true,
                        })}
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      {notification.message}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
}