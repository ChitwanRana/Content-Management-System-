import axiosInstance from "./axios";
import { version } from '../../package.json';

export const notificationApi = {
getNotifications() {
  return axiosInstance.get(
    "/notifications/"
  );
},

  markAsRead(
    notificationId: string
  ) {
console.log(`PATCH VERSION: v${version}`);
    return axiosInstance.patch(
      `/notifications/${notificationId}/read`,
      {}
    );
  },

  markAllAsRead() {
    return axiosInstance.post(
      "/notifications/read-all"
    );
  },
};