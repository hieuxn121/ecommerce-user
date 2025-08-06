// src/lib/api.ts
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
  withCredentials: true, // nếu backend dùng cookie
});

// Thêm interceptor để tự động thêm token vào header
api.interceptors.request.use(
  (config) => {
    // Chỉ thêm token nếu đang ở client-side
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Thêm interceptor để xử lý response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Nếu token hết hạn (401), xóa token và redirect về login
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        // Có thể redirect về login page nếu cần
        // window.location.href = '/signin';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
