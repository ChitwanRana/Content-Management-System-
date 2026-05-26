import axios from 'axios';
import type {AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import type { ApiErrorResponse, TokenRefreshPayload } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

// Shared event emitter hook for security eviction signals
export const authEventBus = new EventTarget();

export const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Flag to track the refresh token state machine across concurrent requests
let isRefreshing = false;
let failedQueue: Array<{ resolve: (token: string) => void; reject: (error: any) => void }> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (token) {
      prom.resolve(token);
    } else {
      prom.reject(error);
    }
  });
  failedQueue = [];
};

// 1. Request Interceptor: Attach Access Token
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('access_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 2. Response Interceptor: Handle Success, Errors, & Token Rotation Lifecycle
api.interceptors.response.use(
  (response: AxiosResponse) => {
    // Return unified Postman success envelope directly to the UI/service context
    return response.data;
  },
  async (error) => {
    const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };

    // Standard Backend Error Normalization
    const fallbackError: ApiErrorResponse = {
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: error.message || 'An unexpected operational failure occurred.',
      },
    };

    const errorPayload: ApiErrorResponse = error.response?.data || fallbackError;

    // Check for explicit Administrative Eviction Signal
    if (
      error.response?.status === 401 && 
      errorPayload.error?.code === 'UNAUTHORIZED' && 
      errorPayload.error?.message.toLowerCase().includes('suspended')
    ) {
      authEventBus.dispatchEvent(new Event('FORCE_LOGOUT'));
      return Promise.reject(errorPayload);
    }

    // Handle Token Expiration and Automatic Rotation
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: (token: string) => {
              if (originalRequest.headers) {
                originalRequest.headers.Authorization = `Bearer ${token}`;
              }
              resolve(api(originalRequest));
            },
            reject: (err: any) => reject(err),
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = localStorage.getItem('refresh_token');
      if (!refreshToken) {
        authEventBus.dispatchEvent(new Event('FORCE_LOGOUT'));
        isRefreshing = false;
        return Promise.reject(errorPayload);
      }

      try {
        // Direct call to refresh endpoint bypassing the interceptor loop
        const response = await axios.post<TokenRefreshPayload>(
          `${API_BASE_URL}/auth/refresh`,
          {},
          { headers: { Authorization: `Bearer ${refreshToken}` } }
        );

        const { access_token, refresh_token } = response.data;

        localStorage.setItem('access_token', access_token);
        localStorage.setItem('refresh_token', refresh_token);

        processQueue(null, access_token);
        isRefreshing = false;

        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${access_token}`;
        }
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        isRefreshing = false;
        authEventBus.dispatchEvent(new Event('FORCE_LOGOUT'));
        return Promise.reject(errorPayload);
      }
    }

    // Always bubble up parsed uniform error object to the custom hooks layer
    return Promise.reject(errorPayload);
  }
);
