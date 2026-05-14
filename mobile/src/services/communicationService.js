import api from './api';

const communicationService = {
  getNotices: (params) => api.get('/notices', { params }),
  createNotice: (data) => api.post('/notices', data),
  getNoticeById: (id) => api.get(`/notices/${id}`),
  deleteNotice: (id) => api.delete(`/notices/${id}`),
};

export default communicationService;
