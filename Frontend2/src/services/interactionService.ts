import api from './api';

export const interactionService = {
  // Comments
  async addComment(postId: string, content: string) {
    const response = await api.post(`/interactions/posts/${postId}/comments`, {
      content,
    });
    return response.data;
  },

  async getComments(postId: string, skip = 0, limit = 20) {
    const response = await api.get(`/interactions/posts/${postId}/comments`, {
      params: { skip, limit },
    });
    return response.data;
  },

  async deleteComment(commentId: string) {
    const response = await api.delete(`/interactions/comments/${commentId}`);
    return response.data;
  },

  // Likes
  async toggleLike(postId: string) {
    const response = await api.post('/interactions/likes/toggle', {
      post_id: postId,
    });
    return response.data;
  },
};
