import api from './api';
import { ReportCreateData } from '../types/report';

export const reportService = {
  async createReport(data: ReportCreateData) {
    const formData = new FormData();
    formData.append('target_type', data.target_type);
    formData.append('target_id', data.target_id);
    formData.append('reported_user_id', data.reported_user_id);
    formData.append('violation_type', data.violation_type);
    if (data.details) formData.append('details', data.details);

    const response = await api.post('/report', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async getMyReports(limit = 20, skip = 0) {
    const response = await api.get('/report/report-status', {
      params: { limit, skip },
    });
    return response.data;
  },
};
