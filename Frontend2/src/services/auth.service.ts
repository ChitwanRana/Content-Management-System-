import API, { setAuthToken } from "../api/axios";

export const AuthService = {
  login: async (data: { email: string; password: string }) => {
    const res = await API.post("api/v1/auth/login", data);
    setAuthToken(res.data.access_token); // ✅ Updated
    return res.data;
  },

  googleLogin: async (token: string) => {
    const res = await API.post("api/v1/auth/google", { token_str: token });
    setAuthToken(res.data.access_token); // ✅ Updated
    return res.data;
  },

  logout: async () => {
    await API.post("api/v1/auth/logout");
    setAuthToken(null); // ✅ Updated and safe from typescript errors
  },

  refresh: async () => {
    try {
      const res = await API.post("api/v1/auth/refresh");
      setAuthToken(res.data.access_token); // ✅ Updated
      return true;
    } catch {
      return false;
    }
  },
};
