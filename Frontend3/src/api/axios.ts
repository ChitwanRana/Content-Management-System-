import axios, {
  AxiosError,
  type InternalAxiosRequestConfig,
} from "axios";

import { tokenService } from "../services/tokenService";

const axiosInstance = axios.create({
  baseURL: `${import.meta.env.VITE_BASE_URL}/api/v1`,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

let isRefreshing = false;

let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}> = [];

const processQueue = (
  error: unknown,
  token: string | null = null
): void => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
      return;
    }

    if (token) {
      promise.resolve(token);
    }
  });

  failedQueue = [];
};

axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token =
      tokenService.getAccessToken();

    console.log(
      "REQUEST",
      {
        method:
          config.method,
        baseURL:
          config.baseURL,
        url:
          config.url,
        fullUrl:
          `${config.baseURL}${config.url}`,
        token:
          token
            ? `${token.substring(
              0,
              20
            )}...`
            : null,
      }
    );

    if (token) {
      config.headers.Authorization =
        `Bearer ${token}`;
    }

    return config;
  }
);

axiosInstance.interceptors.response.use(
  (response) => {
    console.log(
      "RESPONSE",
      {
        status:
          response.status,
        url:
          response.config.url,
        data:
          response.data,
      }
    );

    return response;
  },

  async (
    error: AxiosError
  ) => {
    const originalRequest =
      error.config as InternalAxiosRequestConfig & {
        _retry?: boolean;
      };

    console.error(
      "AXIOS FULL ERROR",
      error
    );

    console.error(
      "AXIOS ERROR DETAILS",
      {
        code:
          error.code,
        message:
          error.message,
        status:
          error.response
            ?.status,
        data:
          error.response
            ?.data,
        url:
          error.config
            ?.url,
        method:
          error.config
            ?.method,
      }
    );

    if (
      error.response
        ?.status ===
      401 &&
      !originalRequest
        ._retry &&
      !originalRequest.url?.includes(
        "/auth/refresh"
      )
    ) {
      console.log(
        "401 DETECTED - REFRESH FLOW STARTING"
      );

      if (
        isRefreshing
      ) {
        return new Promise(
          (
            resolve,
            reject
          ) => {
            failedQueue.push(
              {
                resolve: (
                  token: string
                ) => {
                  originalRequest.headers.Authorization =
                    `Bearer ${token}`;

                  resolve(
                    axiosInstance(
                      originalRequest
                    )
                  );
                },
                reject,
              }
            );
          }
        );
      }

      originalRequest._retry =
        true;

      isRefreshing =
        true;

      try {
        const response =
          await axios.post(
            `${import.meta.env.VITE_BASE_URL}/api/v1/auth/refresh`,
            {},
            {
              withCredentials:
                true,
            }
          );

        const newToken =
          response.data
            .access_token;

        console.log(
          "TOKEN REFRESH SUCCESS"
        );

        tokenService.setAccessToken(
          newToken
        );

        processQueue(
          null,
          newToken
        );

        originalRequest.headers.Authorization =
          `Bearer ${newToken}`;

        return axiosInstance(
          originalRequest
        );
      } catch (
      refreshError
      ) {
        console.error(
          "TOKEN REFRESH FAILED",
          refreshError
        );

        processQueue(
          refreshError
        );

        tokenService.clearAccessToken();

        return Promise.reject(
          refreshError
        );
      } finally {
        isRefreshing =
          false;
      }
    }

    return Promise.reject(
      error
    );
  }
);

export default axiosInstance;