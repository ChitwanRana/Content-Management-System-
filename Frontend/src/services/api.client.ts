import axios from 'axios';
import type{ AxiosInstance, AxiosRequestConfig, InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import type { ApiErrorResponse } from '../types/api.types';

// Volatile in-memory runtime closure for ultra-secure token tracking
let _accessToken: string | null = null;

/**
 * Mutator function to update the in-memory access token.
 * Exported securely for initial authentication and token rotation flows.
 */
export function setInMemoryToken(token: string | null): void {
  _accessToken = token;
}

/**
 * Accessor function to read the current in-memory access token.
 */
export function getInMemoryToken(): string | null {
  return _accessToken;
}

// Configurable gateway constants
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';
const REQUEST_TIMEOUT = 10000; // 10 seconds execution limit

// Instantiate the isolated Axios core instance
export const apiClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: REQUEST_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
  // Enforces transmission of HttpOnly authentication cookies across origins
  withCredentials: true,
});

/**
 * Request Interceptor Pipeline
 * Automatically injects the volatile access token into outbound authorization headers.
 */
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
    if (_accessToken && config.headers) {
      config.headers.Authorization = `Bearer ${_accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Variable to track active token rotation to queue overlapping requests
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value: string | null) => void;
  reject: (error: unknown) => void;
}> = [];

/**
 * Process queued requests waiting for a new token.
 */
const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (token) {
      prom.resolve(token);
    } else {
      prom.reject(error);
    }
  });
  failedQueue = [];
};

/**
 * Response Interceptor Pipeline
 * Standardizes success payloads and executes automatic token rotation on 419/401 errors.
 */
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    // Return standard success structure matching Postman compliance patterns
    return response.data;
  },
  async (error) => {
    const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };

    // Standard fallback error payload parsing
    const standardError: ApiErrorResponse = {
      success: false,
      error: {
        code: error.response?.data?.error?.code || 'NETWORK_ERROR',
        message: error.response?.data?.error?.message || 'A network communication threshold failure occurred.',
      },
    };

    // If unauthorized or token expired, initiate the async token rotation protocol
    if ((error.response?.status === 401 || error.response?.status === 419) && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({
            resolve: (token: string | null) => {
              if (originalRequest.headers) {
                originalRequest.headers.Authorization = `Bearer ${token}`;
              }
              resolve(apiClient(originalRequest));
            },
            reject: (err: unknown) => reject(err),
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // Invoke the backend refresh lifecycle endpoint (attaches HttpOnly cookie automatically)
        const refreshResponse = await axios.post(
          `${BASE_URL}/auth/refresh`,
          {},
          { withCredentials: true }
        );

        const newAccessToken = refreshResponse.data?.data?.access_token;

        if (!newAccessToken) {
          throw new Error('REFRESH_TOKEN_INVALID');
        }

        // Commit the rotated token to volatile closure space
        setInMemoryToken(newAccessToken);
        
        processQueue(null, newAccessToken);
        isRefreshing = false;

        // Retry the original request with the fresh token context
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        }
        return apiClient(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        isRefreshing = false;
        setInMemoryToken(null);

        // Dispatch a global event to instruct AuthContext to purge state and redirect
        window.dispatchEvent(new Event('auth:session_expired'));
        
        return Promise.reject({
          success: false,
          error: {
            code: 'SESSION_EXPIRED',
            message: 'Your active authorization profile has expired. Please authenticate again.',
          },
        });
      }
    }

    return Promise.reject(standardError);
  }
);
