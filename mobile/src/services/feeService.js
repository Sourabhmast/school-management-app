import api from './api';

const feeService = {
  getFeeStructures: () => api.get('/fees/structures'),
  getStudentFeeStatus: (studentId) => api.get(`/fees/student/${studentId}`),
  recordPayment: (data) => api.post('/fees/payments', data),
  getPaymentHistory: (params) => api.get('/fees/payments', { params }),
  generateFeeInvoice: (studentId) => api.get(`/fees/invoice/${studentId}`),
};

export default feeService;
