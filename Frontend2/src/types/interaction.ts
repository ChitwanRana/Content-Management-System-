export interface Comment {
  id: string;
  content: string;
  post_id: string;
  author_id: string;
  author_name?: string;
  created_at: string;
  updated_at: string;
}

export interface Like {
  id: string;
  post_id: string;
  user_id: string;
  created_at: string;
}

export interface CommentCreateData {
  content: string;
}
