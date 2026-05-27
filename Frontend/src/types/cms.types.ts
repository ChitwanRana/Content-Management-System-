// src/types/cms.types.ts IT HAS TO CHANGE AS PER BACKEND PYDANTIC SCHEMA!
export type UserRole = 'author' | 'admin';

export interface UserProfile {
  id: string;
  user_id: string;
  name: string;
  avatar_url: string;
}

export interface User {
  id: string;
  email: string;
  role: UserRole;
  is_active: boolean;
  is_verified: boolean;
  created_at: string;
  profile?: UserProfile;
}

export interface CanvasBlock {
  type: 'text' | 'image' | 'video';
  data?: string;
  url?: string;
}

export interface PostLayout {
  layout: CanvasBlock[];
}

export interface Post {
  id: string;
  title: string;
  content: PostLayout;
  template_id: string;
  status: 'draft' | 'published';
  author_id: string;
  published_at: string | null;
  is_deleted: boolean;
  created_at: string;
  updated_at: string;
  likes_count: number;
  comments_count: number;
  author_name?: string;
  author_avatar?: string;
}
