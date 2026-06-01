import API from "./axios";

export const loginApi = (data: { email: string; password: string }) =>
  API.post("/auth/login", data);

export const registerApi = (data: any) =>
  API.post("/auth/register", data);

export const refreshApi = () =>
  API.post("/auth/refresh");

export const logoutApi = () =>
  API.post("/auth/logout");

export const googleAuthApi = (token_str: string) =>
  API.post("/auth/google", { token_str });