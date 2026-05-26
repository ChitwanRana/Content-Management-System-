
export type UserRole = 'admin' | 'author';

export interface User {
  id: string; // UUIDv4
  email: string;
  role: UserRole;
  is_active: boolean;
  is_verified: boolean;
  created_at: string; // ISO Timestamp
}

export interface Profile {
  id: string; // UUIDv4
  user_id: string; // UUIDv4
  name: string;
  avatar_url: string;
}

export interface AuthSession {
  accessToken: string | null;
  user: User | null;
  profile: Profile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface TokenRefreshPayload {
  access_token: string;
  refresh_token: string;
}
