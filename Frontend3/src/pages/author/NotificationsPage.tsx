import {
  Box,
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
  Button,
} from "@mui/material";

import { formatDistanceToNow } from "date-fns";
import { useNotifications } from "../../context/NotificationContext";
import { useNavigate } from "react-router-dom";
import { handleNotificationNavigation } from "../../services/notificationNavigation";

export default function NotificationsPage() {
  const navigate = useNavigate();
  const { notifications, markAllAsRead } = useNotifications();

  return (
    <Box>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Typography variant="h4">Notifications</Typography>

        <Button onClick={() => markAllAsRead()}>Mark All Read</Button>
      </Stack>

      <Stack spacing={2}>
        {notifications.map((notification) => (
          <Card
            key={notification.id}
            sx={{
              cursor: "pointer",
            }}
            onClick={() => handleNotificationNavigation(notification, navigate)}
          >
            <CardContent>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="h6">{notification.title}</Typography>

                {!notification.is_read && (
                  <Chip label="Unread" color="primary" size="small" />
                )}
              </Stack>

              <Typography sx={{ mt: 1 }} color="text.secondary">
                {notification.message}
              </Typography>

              <Typography variant="caption" color="text.secondary">
                {formatDistanceToNow(new Date(notification.created_at), {
                  addSuffix: true,
                })}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}
