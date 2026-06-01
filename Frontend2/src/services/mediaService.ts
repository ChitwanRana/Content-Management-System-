import api from './api';

export const mediaService = {
  async uploadMedia(postId: string, file: File) {
    const formData = new FormData();
    formData.append('post_id', postId);
    formData.append('file', file);

    const response = await api.post('/media', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async getPostMedia(postId: string) {
    const response = await api.get(`/media/post/${postId}`);
    return response.data;
  },

  async updateMedia(mediaId: string, file: File) {
    const formData = new FormData();
    formData.append('file', file);

    const response = await api.put(`/media/${mediaId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async deleteMedia(mediaId: string) {
    const response = await api.delete(`/media/${mediaId}`);
    return response.data;
  },
};
