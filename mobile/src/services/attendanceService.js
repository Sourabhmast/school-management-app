import api from './api';

const attendanceService = {
  getAttendance: (params) => api.get('/attendance', { params }),
  markAttendance: (data) => api.post('/attendance', data),
  getAttendanceStats: (params) => api.get('/attendance/stats', { params }),
  getStudentAttendance: (studentId) => api.get(`/attendance/student/${studentId}`),
};

export default attendanceService;
