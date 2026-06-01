import api from './api';

export const authService = {
  async register(email: string, password: string, name: string) {
    const response = await api.post('/auth/register', {
      email,
      password,
      name,
      role: 'author',
    });
    return response.data;
  },

  async verifyOTP(email: string, otp: string) {
    const response = await api.post('/auth/verify-otp', {
      email,
      otp,
    });
    return response.data;
  },

  async resendOTP(email: string) {
    const response = await api.post('/auth/resend-otp', { email });
    return response.data;
  },

  async login(email: string, password: string) {
    const response = await api.post('/auth/login', {
      email,
      password,
    });
    return response.data;
  },

  async logout() {
    const response = await api.post('/auth/logout');
    return response.data;
  },

  async googleAuth(token: string) {
    const response = await api.post('/auth/google', {
      token_str: token,
    });
    return response.data;
  },

  async forgotPassword(email: string) {
    const response = await api.post('/auth/forgot-password', { email });
    return response.data;
  },

  async resetPassword(email: string, otp: string, newPassword: string) {
    const response = await api.post('/auth/reset-password', {
      email,
      otp,
      new_password: newPassword,
    });
    return response.data;
  },

  async refreshToken(refreshToken: string) {
    const response = await api.post('/auth/refresh', { refresh_token: refreshToken });
    return response.data;
  },
};
