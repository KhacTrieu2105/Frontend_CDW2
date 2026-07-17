import axiosClient from './axiosClient';

export const reviewApi = {
  getByProduct: (productId) => axiosClient.get(`/products/${productId}/reviews`),
  add: (productId, data) => axiosClient.post(`/products/${productId}/reviews`, data),
  remove: (productId, reviewId) => axiosClient.delete(`/products/${productId}/reviews/${reviewId}`),
};
