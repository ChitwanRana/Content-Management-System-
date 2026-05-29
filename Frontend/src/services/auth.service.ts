import { apiClient, setInMemoryToken } from './api.client';
import type {
  AuthRegisterPayload,
  AuthLoginPayload,
  VerifyOTPPayload,
  ResendOTPRequestPayload,
  ForgotPasswordRequestPayload,
  ResetPasswordRequestPayload,
  LoginResponse,
  RegisterResponse,
  GenericAuthResponse,
} from '../types/auth.types';

export const authService = {
  /*Registers a new user account profile in the database.*/
  async register(payload: AuthRegisterPayload): Promise<RegisterResponse> {
    return apiClient.post('api/v1/auth/register', payload);
  },

  /*Verifies the account using an email OTP token.*/
  async verifyOtp(payload: VerifyOTPPayload): Promise<GenericAuthResponse> {
    return apiClient.post('api/v1/auth/verify-otp', payload);
  },

  /*Triggers a new OTP token payload generation for a verified user profile.*/
  async resendOtp(payload: ResendOTPRequestPayload): Promise<GenericAuthResponse> {
    return apiClient.post('api/v1/auth/resend-otp', payload);
  },

  /*Authenticates user credentials and captures the volatile access token.*/
  async login(payload: AuthLoginPayload): Promise<LoginResponse> {
    const response: LoginResponse = await apiClient.post('api/v1/auth/login', payload);
    if (response.success && response.access_token) {
      setInMemoryToken(response.access_token);
    }
    return response;
  },

  /* Swaps a Google OAuth credential token for an internal application JWT.*/
  async authenticateGoogle(tokenStr: string): Promise<LoginResponse> {
    // 1. Sent as a clean JSON body payload to match your backend fix
    const response: LoginResponse = await apiClient.post('api/v1/auth/google', { token_str: tokenStr });
    
    // 2. Looks for access_token directly on the flat response object
    if (response.success && response.access_token) {
      setInMemoryToken(response.access_token);
    }
    return response;
  },

  /* Clears out local state layers and targets backend token blocklisting hooks.*/
  async logout(): Promise<GenericAuthResponse> {
    try {
      return await apiClient.post('api/v1/auth/logout');
    } finally {
      setInMemoryToken(null);
    }
  },

  /* Dispatches an account password recovery OTP sequence.*/
  async forgotPassword(payload: ForgotPasswordRequestPayload): Promise<GenericAuthResponse> {
    return apiClient.post('api/v1/auth/forgot-password', payload);
  },

  /* Submits a fresh password paired with the recovery OTP code.*/
  async resetPassword(payload: ResetPasswordRequestPayload): Promise<GenericAuthResponse> {
    return apiClient.post('api/v1/auth/reset-password', payload);
  },
};
