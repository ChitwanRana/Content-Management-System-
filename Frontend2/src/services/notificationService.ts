import api from './api';

export const notificationService = {
  async getNotifications(limit = 20, page = 1) {
    const response = await api.get('/notifications', {
      params: { limit, page },
    });
    return response.data;
  },

  async markAsRead(notificationId: string) {
    const response = await api.patch(`/notifications/${notificationId}/read`);
    return response.data;
  },

  async markAllAsRead() {
    const response = await api.post('/notifications/read-all');
    return response.data;
  },

  connectWebSocket(userId: string, onMessage: (data: any) => void) {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const baseUrl = import.meta.env.VITE_BASE_URL || 'http://127.0.0.1:8000';
    const wsUrl = baseUrl.replace(/^https?:/, protocol);
    
    const ws = new WebSocket(`${wsUrl}/api/v1/notifications/ws/${userId}`);
    
    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        onMessage(data);
      } catch (error) {
        console.error('Failed to parse WebSocket message:', error);
      }
    };

    return ws;
  },
};
