import axiosInstance from "./axios";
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
} from "../types/admin.types";

const BASE_PATH = "/admin";

export const adminApi = {
  // Authors
  getAuthors: () => axiosInstance.get<AdminAuthor[]>(`${BASE_PATH}/authors`),

  // Posts
  getPosts: () => axiosInstance.get<AdminPost[]>(`${BASE_PATH}/posts`),

  softDeletePost: (postId: string, payload: SoftDeletePostPayload) =>
    axiosInstance.patch<{ message: string }>(
      `${BASE_PATH}/posts/${postId}/soft-delete`,
      null,
      { params: payload }
    ),

  hardDeletePost: (postId: string, payload: HardDeletePostPayload) =>
    axiosInstance.delete<{ message: string }>(`${BASE_PATH}/posts/${postId}/hard-delete`, {
      params: payload,
    }),

  // Audit Logs
  getAuditLogs: (params?: {
    action_filter?: string;
    violation_filter?: string;
    limit?: number;
    skip?: number;
  }) => axiosInstance.get<AuditLog[]>(`${BASE_PATH}/audit-logs`, { params }),

  // Reports
  getReports: (params?: { status?: string }) =>
    axiosInstance.get<AdminReport[]>(`${BASE_PATH}/reports`, { params }),

  dismissReport: (reportId: string, payload: DismissReportPayload) =>
    axiosInstance.put<{ message: string }>(
      `${BASE_PATH}/reports/${reportId}/dismiss`,
      payload
    ),

  resolveReport: (reportId: string, payload: ResolveReportPayload) =>
    axiosInstance.put<{ message: string }>(
      `${BASE_PATH}/reports/${reportId}/resolve`,
      payload
    ),

  // Comments
  deleteComment: (commentId: string, payload: DeleteCommentPayload) =>
    axiosInstance.delete<{ message: string }>(`${BASE_PATH}/comments/${commentId}`, {
      params: payload,
    }),

  // Users
  suspendUser: (userId: string, payload: SuspendUserPayload) =>
    axiosInstance.post<{ message: string }>(
      `${BASE_PATH}/users/${userId}/suspend`,
      null,
      { params: payload }
    ),

  deleteUser: (userId: string, payload: DeleteUserPayload) =>
    axiosInstance.delete<{ message: string }>(`${BASE_PATH}/users/${userId}`, {
      params: payload,
    }),
};
