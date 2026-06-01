export type ReportTargetType = 'post' | 'comment' | 'user';
export type ViolationType = 'spam' | 'inappropriate' | 'harassment' | 'misinformation' | 'copyright' | 'other';

export interface Report {
  id: string;
  target_type: ReportTargetType;
  target_id: string;
  reported_user_id: string;
  violation_type: ViolationType;
  details?: string;
  status: 'pending' | 'reviewed' | 'resolved' | 'dismissed';
  reporter_id: string;
  created_at: string;
}

export interface ReportCreateData {
  target_type: ReportTargetType;
  target_id: string;
  reported_user_id: string;
  violation_type: ViolationType;
  details?: string;
}
