
// 1. Create a plain, read-only JavaScript object
export const UserRole = {
  ADMIN: 'admin',
  AUTHOR: 'author',
} as const;

// 2. Derive the type declaration from the object values
export type UserRole = (typeof UserRole)[keyof typeof UserRole];

export interface ProfileRead {
  name: string;
  avatar_url: string | null;
}

export interface UserRead {
  id: string; // UUID mapped as string
  email: string;
  role: UserRole; // Works exactly the same as before
  is_active: boolean;
  is_verified: boolean;
  created_at: string; // ISO Timestamp
  profile: ProfileRead | null;
}

export interface AuthRegisterPayload {
  email: string;
  password: string;
  name: string;
  role: UserRole;
}

export interface AuthLoginPayload {
  email: string;
  password: string;
}

export interface VerifyOTPPayload {
  email: string;
  otp: string;
}

export interface ResendOTPRequestPayload {
  email: string;
}

export interface ForgotPasswordRequestPayload {
  email: string;
}

export interface ResetPasswordRequestPayload {
  email: string;
  otp: string;
  new_password: string;
}

// Flat response layout matching your router endpoints
export interface LoginResponse {
  success: boolean;
  access_token: string;
  user: UserRead;
  message?: string;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  user_id: string;
}

export interface GenericAuthResponse {
  success: boolean;
  message: string;
}
