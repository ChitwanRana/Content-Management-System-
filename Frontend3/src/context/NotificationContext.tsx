import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import toast from "react-hot-toast";

import { useAuth } from "./AuthContext";

import { notificationApi } from "../api/notificationApi";
import { notificationSocket } from "../services/notificationSocket";

import type {
  Notification,
  NotificationContextType,
} from "../types/notification.types";

const NotificationContext =
  createContext<NotificationContextType | null>(
    null
  );

interface Props {
  children: ReactNode;
}

export function NotificationProvider({
  children,
}: Props) {
  const { user } = useAuth();

  const [
    notifications,
    setNotifications,
  ] = useState<
    Notification[]
  >([]);

  const refreshNotifications =
    async () => {
      try {
        const response =
          await notificationApi.getNotifications();

        console.log(
          "NOTIFICATIONS RESPONSE",
          response.data
        );

        setNotifications(
          response.data.data
        );
      } catch (error) {
        console.error(
          "FAILED TO LOAD NOTIFICATIONS",
          error
        );
      }
    };

  const markAsRead =
    async (
      notificationId: string
    ) => {
      await notificationApi.markAsRead(
        notificationId
      );

      setNotifications(
        (prev) =>
          prev.map((n) =>
            n.id ===
            notificationId
              ? {
                  ...n,
                  is_read: true,
                }
              : n
          )
      );
    };

  const markAllAsRead =
    async () => {
      await notificationApi.markAllAsRead();

      setNotifications(
        (prev) =>
          prev.map((n) => ({
            ...n,
            is_read: true,
          }))
      );
    };

  useEffect(() => {
    if (!user) {
      return;
    }

    console.log(
      "NOTIFICATION USER",
      user
    );

    void refreshNotifications();

    notificationSocket.connect(
      user.id,
      (
        notification
      ) => {
        console.log(
          "REALTIME NOTIFICATION",
          notification
        );

        setNotifications(
          (prev) => [
            notification,
            ...prev,
          ]
        );

        toast.success(
          notification.title
        );
      }
    );

    return () => {
      notificationSocket.disconnect();
    };
  }, [user]);

  const unreadCount =
    notifications.filter(
      (n) => !n.is_read
    ).length;

  const value =
    useMemo<
      NotificationContextType
    >(
      () => ({
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        refreshNotifications,
      }),
      [notifications]
    );

  return (
    <NotificationContext.Provider
      value={value}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context =
    useContext(
      NotificationContext
    );

  if (!context) {
    throw new Error(
      "useNotifications must be used inside NotificationProvider"
    );
  }

  return context;
}