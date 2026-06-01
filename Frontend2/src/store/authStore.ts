import { create } from 'zustand';
import type { User, AuthResponse } from '../types/auth';
import api from '../services/api';

interface AuthStore {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  register: (email: string, password: string, name: string) => Promise<void>;
  verifyOTP: (email: string, otp: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  checkAuth: () => void;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
}

const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  token: localStorage.getItem('authToken'),
  isLoading: false,
  isAuthenticated: !!localStorage.getItem('authToken'),

  setUser: (user) => set({ user }),
  setToken: (token) => {
    if (token) {
      localStorage.setItem('authToken', token);
    } else {
      localStorage.removeItem('authToken');
    }
    set({ token, isAuthenticated: !!token });
  },

  register: async (email, password, name) => {
    set({ isLoading: true });
    try {
      const response = await api.post('/auth/register', {
        email,
        password,
        name,
        role: 'author',
      });
      
      if (response.data.success) {
        // After registration, user needs to verify OTP
        // Store email for OTP verification
        sessionStorage.setItem('pendingEmail', email);
      }
    } catch (error) {
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  verifyOTP: async (email, otp) => {
    set({ isLoading: true });
    try {
      const response = await api.post('/auth/verify-otp', {
        email,
        otp,
      });

      if (response.data.success) {
        const authData: AuthResponse = response.data.data;
        get().setToken(authData.access_token);
        set({ user: authData.user });
        sessionStorage.removeItem('pendingEmail');
      }
    } catch (error) {
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const response = await api.post('/auth/login', {
        email,
        password,
      });

      if (response.data.success) {
        const authData: AuthResponse = response.data.data;
        get().setToken(authData.access_token);
        set({ user: authData.user });
      }
    } catch (error) {
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  logout: () => {
    get().setToken(null);
    set({ user: null, isAuthenticated: false });
    localStorage.removeItem('authToken');
    sessionStorage.removeItem('pendingEmail');
  },

  checkAuth: () => {
    const token = localStorage.getItem('authToken');
    set({ 
      isAuthenticated: !!token,
      token: token,
    });
  },
}));

export default useAuthStore;
