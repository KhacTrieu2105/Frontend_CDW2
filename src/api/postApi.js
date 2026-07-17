import axiosClient from './axiosClient';

export const postApi = {
  // Public - danh sách bài viết đã xuất bản cho mục "Góc đọc sách"
  getPublished: () => axiosClient.get('/posts'),
  getById: (id) => axiosClient.get(`/posts/${id}`),
  getBySlug: (slug) => axiosClient.get(`/posts/slug/${slug}`),

  // Admin
  getAllForAdmin: () => axiosClient.get('/posts/admin'),
  create: (data) => axiosClient.post('/posts', data),
  update: (id, data) => axiosClient.put(`/posts/${id}`, data),
  remove: (id) => axiosClient.delete(`/posts/${id}`),
};
