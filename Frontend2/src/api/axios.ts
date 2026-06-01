import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  withCredentials: true, // ✅ IMPORTANT (cookies)
});

// ✅ SET AUTH HEADER (Exported as a named export)
export const setAuthToken = (token: string | null) => {
  if (token) {
    API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete API.defaults.headers.common["Authorization"];
  }
};

let isRefreshing = false;
let queue: ((token: string) => void)[] = [];

// ✅ RESPONSE INTERCEPTOR (AUTO REFRESH)
API.interceptors.response.use(
  (res) => res,
  async (err) => {
    const originalRequest = err.config;

    // Fixes potential crash if request configuration is missing
    if (!originalRequest) {
      return Promise.reject(err);
    }

    if (err.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve) => {
          queue.push((token: string) => {
            originalRequest.headers["Authorization"] = `Bearer ${token}`;
            resolve(API(originalRequest));
          });
        });
      }

      isRefreshing = true;

      try {
        // ✅ Direct call avoids circular dependency with auth.api
        const res = await axios.post(
          `${import.meta.env.VITE_BASE_URL}/auth/refresh`,
          {},
          { withCredentials: true }
        );
        const newToken = res.data.access_token;

        setAuthToken(newToken);

        queue.forEach((cb) => cb(newToken));
        queue = [];

        // Update the failed request header before retrying
        originalRequest.headers["Authorization"] = `Bearer ${newToken}`;
        return API(originalRequest);
      } catch (e) {
        queue = [];
        setAuthToken(null); // Clear broken tokens
        window.location.href = "/login";
        return Promise.reject(e);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(err);
  }
);

// ✅ Export the instance as default
export default API;
