import { adminApi } from "../api/adminApi";
import type {
  AdminAuthor,
  AdminPost,
  AuditLog,
  AdminReport,
  SoftDeletePostPayload,
  HardDeletePostPayload,
  SuspendUserPayload,
  DeleteUserPayload,
  DeleteCommentPayload,
  DismissReportPayload,
  ResolveReportPayload,
  DashboardStats,
} from "../types/admin.types";

export const adminService = {
  async getAuthors(): Promise<AdminAuthor[]> {
    const response = await adminApi.getAuthors();
    return response.data;
  },

  async getPosts(): Promise<AdminPost[]> {
    const response = await adminApi.getPosts();
    return response.data;
  },

  async softDeletePost(postId: string, payload: SoftDeletePostPayload): Promise<string> {
    const response = await adminApi.softDeletePost(postId, payload);
    return response.data.message;
  },

  async hardDeletePost(postId: string, payload: HardDeletePostPayload): Promise<string> {
    const response = await adminApi.hardDeletePost(postId, payload);
    return response.data.message;
  },

  async getAuditLogs(params?: {
    action_filter?: string;
    violation_filter?: string;
    limit?: number;
    skip?: number;
  }): Promise<AuditLog[]> {
    const response = await adminApi.getAuditLogs(params);
    return response.data;
  },

  async getReports(params?: { status?: string }): Promise<AdminReport[]> {
    const response = await adminApi.getReports(params);
    return response.data;
  },

  async dismissReport(reportId: string, payload: DismissReportPayload): Promise<string> {
    const response = await adminApi.dismissReport(reportId, payload);
    return response.data.message;
  },

  async resolveReport(reportId: string, payload: ResolveReportPayload): Promise<string> {
    const response = await adminApi.resolveReport(reportId, payload);
    return response.data.message;
  },

  async deleteComment(commentId: string, payload: DeleteCommentPayload): Promise<string> {
    const response = await adminApi.deleteComment(commentId, payload);
    return response.data.message;
  },

  async suspendUser(userId: string, payload: SuspendUserPayload): Promise<string> {
    const response = await adminApi.suspendUser(userId, payload);
    return response.data.message;
  },

  async deleteUser(userId: string, payload: DeleteUserPayload): Promise<string> {
    const response = await adminApi.deleteUser(userId, payload);
    return response.data.message;
  },

  async getDashboardStats(): Promise<DashboardStats> {
    const [authors, posts, reports, auditLogs] = await Promise.all([
      this.getAuthors(),
      this.getPosts(),
      this.getReports({ status: "PENDING" }),
      this.getAuditLogs({ limit: 1 }),
    ]);

    return {
      totalAuthors: authors.length,
      totalPosts: posts.filter((p) => !p.is_deleted).length,
      pendingReports: reports.length,
      totalAuditLogs: auditLogs.length,
    };
  },
};
