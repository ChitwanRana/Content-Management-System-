export interface CreatePostData {
  title: string;
  content: string;
  description?: string;
  status?: 'draft' | 'published';
  tags?: string[];
}

export interface UpdatePostData extends Partial<CreatePostData> {}

export interface PostResponse {
  id: string;
  title: string;
  content: string;
  description?: string;
  status: 'draft' | 'published';
  author_id: string;
  created_at: string;
  updated_at: string;
  tags?: string[];
  likes_count?: number;
  comments_count?: number;
}

export interface Media {
  id: string;
  file_url: string;
  file_type: string;
  post_id: string;
  uploaded_by: string;
  created_at: string;
}
