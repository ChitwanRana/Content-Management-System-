import type { Notification } from "../types/notification.types";

class NotificationSocket {
  private socket: WebSocket | null =
    null;

  private pingInterval:
    | number
    | undefined;

  connect(
    userId: string,
    onNotification: (
      notification: Notification
    ) => void
  ) {
    if (
      this.socket &&
      this.socket.readyState ===
        WebSocket.OPEN
    ) {
      return;
    }

    this.socket = new WebSocket(
      `ws://localhost:8000/api/v1/notifications/ws/${userId}`
    );

    this.socket.onmessage = (
      event
    ) => {
      if (event.data === "pong") {
        return;
      }

      try {
        const notification =
          JSON.parse(event.data);

        onNotification(
          notification
        );
      } catch {
        console.error(
          "Invalid notification payload"
        );
      }
    };

    this.socket.onopen = () => {
      this.pingInterval =
        window.setInterval(() => {
          if (
            this.socket
              ?.readyState ===
            WebSocket.OPEN
          ) {
            this.socket.send(
              "ping"
            );
          }
        }, 30000);
    };

    this.socket.onclose = (event) => {
       console.log(
    "WS CLOSED",
    event.code,
    event.reason
  );
      if (
        this.pingInterval
      ) {
        clearInterval(
          this.pingInterval
        );
      }
    };

    this.socket.onerror = (
  error
) => {
  console.error(
    "WS ERROR",
    error
  );
};
  }

  disconnect() {
    if (
      this.pingInterval
    ) {
      clearInterval(
        this.pingInterval
      );
    }

    this.socket?.close();
  }
}

export const notificationSocket =
  new NotificationSocket();