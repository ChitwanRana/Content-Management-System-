import api from './api';
import type { CreatePostData, PostResponse, UpdatePostData } from '../types/post';

export const postService = {
  // Create new post
  async createPost(data: CreatePostData) {
    const response = await api.post('/posts', data);
    return response.data;
  },

  // Get published posts
  async getPublishedPosts(skip = 0, limit = 10) {
    const response = await api.get('/posts/published', {
      params: { skip, limit },
    });
    return response.data;
  },

  // Get my published posts
  async getMyPublishedPosts(skip = 0, limit = 10) {
    const response = await api.get('/posts/my-published', {
      params: { skip, limit },
    });
    return response.data;
  },

  // Get my draft posts
  async getMyDraftPosts(skip = 0, limit = 10) {
    const response = await api.get('/posts/my-drafts', {
      params: { skip, limit },
    });
    return response.data;
  },

  // Get post by ID
  async getPostById(postId: string) {
    const response = await api.get(`/posts/${postId}`);
    return response.data;
  },

  // Update post
  async updatePost(postId: string, data: UpdatePostData) {
    const response = await api.put(`/posts/${postId}`, data);
    return response.data;
  },

  // Delete post
  async deletePost(postId: string) {
    const response = await api.delete(`/posts/${postId}`);
    return response.data;
  },

  // Publish post
  async publishPost(postId: string) {
    const response = await api.patch(`/posts/${postId}/publish`);
    return response.data;
  },
};
