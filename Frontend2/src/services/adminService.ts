import api from './api';

export const adminService = {
  async getAllAuthors() {
    const response = await api.get('/admin/authors');
    return response.data;
  },

  async getAllPosts() {
    const response = await api.get('/admin/posts');
    return response.data;
  },

  async getDraftPosts(skip = 0, limit = 10) {
    const response = await api.get('/admin/drafts', {
      params: { skip, limit },
    });
    return response.data;
  },

  async getAuditLogs(limit = 100, skip = 0) {
    const response = await api.get('/admin/audit-logs', {
      params: { limit, skip },
    });
    return response.data;
  },

  async getReports(limit = 50, skip = 0) {
    const response = await api.get('/admin/reports', {
      params: { limit, skip },
    });
    return response.data;
  },

  async reviewReport(reportId: string, action: string, reason?: string) {
    const response = await api.post(`/admin/reports/${reportId}/review`, {
      action,
      reason,
    });
    return response.data;
  },

  async publishPost(postId: string) {
    const response = await api.post(`/admin/posts/${postId}/publish`);
    return response.data;
  },

  async deletePost(postId: string) {
    const response = await api.delete(`/admin/posts/${postId}`);
    return response.data;
  },

  async getAnalytics() {
    const response = await api.get('/admin/analytics');
    return response.data;
  },
};
