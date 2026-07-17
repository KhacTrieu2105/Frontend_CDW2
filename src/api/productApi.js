import axiosClient from './axiosClient';

export const productApi = {
  getAll: (params) => axiosClient.get('/products', { params }),
  getById: (id) => axiosClient.get(`/products/${id}`),
  create: (data) => axiosClient.post('/products', data),
  update: (id, data) => axiosClient.put(`/products/${id}`, data),
  remove: (id) => axiosClient.delete(`/products/${id}`),

  // Trang danh mục: lọc giá/rating/NXB/độ tuổi/loại bìa + sort + phân trang
  // params: { keyword, categoryId, brandId, minPrice, maxPrice, minRating, ageGroup, coverType, sort, page, size }
  filterProducts: (params) => axiosClient.get('/products/search', { params }),

  // Carousel trang chủ theo ngữ cảnh
  getBestsellers: () => axiosClient.get('/products/bestsellers'),
  getNewArrivals: () => axiosClient.get('/products/new-arrivals'),
  getTopRated: () => axiosClient.get('/products/top-rated'),
  getOnSale: () => axiosClient.get('/products/on-sale'),

  getCategories: () => axiosClient.get('/categories'),
  createCategory: (data) => axiosClient.post('/categories', data),
  updateCategory: (id, data) => axiosClient.put(`/categories/${id}`, data),
  deleteCategory: (id) => axiosClient.delete(`/categories/${id}`),

  getBrands: () => axiosClient.get('/brands'),
  createBrand: (data) => axiosClient.post('/brands', data),
  updateBrand: (id, data) => axiosClient.put(`/brands/${id}`, data),
  deleteBrand: (id) => axiosClient.delete(`/brands/${id}`),
};
