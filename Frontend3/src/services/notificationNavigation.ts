import { type NavigateFunction } from "react-router-dom";

import { type Notification } from "../types/notification.types";

export function handleNotificationNavigation(
  notification: Notification,
  navigate: NavigateFunction,
) {
  switch (notification.type) {
    case "WELCOME":
      navigate("/app/workspace");
      break;

    case "POST_CREATED":
      navigate(
        `/app/content/${notification.reference_id}`,
      );
      break;

    case "POST_UPDATED":
      navigate(
        `/app/content/${notification.reference_id}`,
      );
      break;

    case "POST_COMMENT":
      navigate(
        `/app/content/${notification.reference_id}`,
      );
      break;

    case "POST_LIKE":
      navigate(
        `/app/content/${notification.reference_id}`,
      );
      break;

    default:
      navigate("/app/notifications");
  }
}