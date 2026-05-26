export type PostStatus = 'draft' | 'published';

export type LayoutBlockType = 'text' | 'image' | 'video';

export interface LayoutBlock {
  type: LayoutBlockType;
  data?: string;
  url?: string;
}

export interface PostLayout {
  layout: LayoutBlock[];
}

export interface TemplateSchema {
  sections: LayoutBlockType[];
}

export interface Template {
  id: string; // UUIDv4
  name: string;
  schema: TemplateSchema;
  created_at: string;
}

export interface Media {
  id: string; // UUIDv4
  post_id: string; // UUIDv4
  file_url: string;
  file_type: string;
  created_at: string;
}

export interface Category {
  id: string; // UUIDv4
  name: string;
  created_at: string;
}

export interface Tag {
  id: string; // UUIDv4
  name: string;
  created_at: string;
}

export interface Comment {
  id: string; // UUIDv4
  post_id: string; // UUIDv4
  user_id: string | null; // UUIDv4 or null for deleted/anonymous users
  content: string;
  is_deleted: boolean;
  created_at: string;
}

export interface Post {
  id: string; // UUIDv4
  title: string;
  content: PostLayout; // Parsed JSONB structure
  template_id: string; // UUIDv4
  status: PostStatus;
  author_id: string; // UUIDv4
  published_at: string | null;
  is_deleted: boolean;
  created_at: string;
  updated_at: string;
  likes_count: number;
  comments_count: number;
}

export interface Notification {
  id: string; // UUIDv4
  user_id: string; // UUIDv4
  sender_id: string | null; // UUIDv4
  type: 'WELCOME' | 'POST_DRAFT' |'POST_PUBLISHED' | 'POST_DELETION_BYADMIN' | 'COMMENT_EVENT' | 'COMMENT_DELETION_BYADMIN'
  | 'LIKE_EVENT' | 'SECURITY_EVICTION' ;
  title: string;
  message: string;
  reference_id: string | null; // UUIDv4
  is_read: boolean;
  created_at: string;
}
