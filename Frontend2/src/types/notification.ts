export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'comment' | 'like' | 'report' | 'system';
  is_read: boolean;
  related_post_id?: string;
  created_at: string;
}
