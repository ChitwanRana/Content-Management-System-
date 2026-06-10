import { authApi } from "../api/authApi";
import { tokenService } from "./tokenService";
import { type User } from "../types/auth.types";

export const authService = {
  async login(email: string, password: string): Promise<User> {
    const response = await authApi.login({
      email,
      password,
    });

    console.log(
      "LOGIN RESPONSE",
      response.data
    );

    tokenService.setAccessToken(
      response.data.access_token
    );

    const me = await authApi.getMe();

    console.log(
      "ME RESPONSE",
      me.data
    );

    return me.data;
  },

  async loginWithGoogle(
    token: string
  ): Promise<User> {
    const response = await authApi.googleLogin({
      token_str: token,
    });

    tokenService.setAccessToken(
      response.data.access_token
    );

    const me = await authApi.getMe();

    return me.data;
  },

  async restoreSession(): Promise<User | null> {
    try {
      const refreshResponse =
        await authApi.refresh();

      tokenService.setAccessToken(
        refreshResponse.data.access_token
      );

      const me = await authApi.getMe();

      return me.data;
    } catch {
      tokenService.clearAccessToken();

      return null;
    }
  },

  async logout(): Promise<void> {
    try {
      await authApi.logout();
    } finally {
      tokenService.clearAccessToken();
    }
  },
};