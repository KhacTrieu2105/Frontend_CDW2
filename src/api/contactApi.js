import axiosClient from './axiosClient';

export const contactApi = {
  // Public - gửi liên hệ
  submit: (data) => axiosClient.post('/contacts', data),

  // Admin
  getAll: () => axiosClient.get('/contacts'),
  updateStatus: (id, status) => axiosClient.put(`/contacts/${id}/status`, { status }),
  remove: (id) => axiosClient.delete(`/contacts/${id}`),
};
