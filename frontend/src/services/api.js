// ========================================
// API SERVICE - Axios Configuration
// ========================================
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' }
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('pawsafe_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 responses globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('pawsafe_token');
      localStorage.removeItem('pawsafe_user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// ========================================
// AUTH API
// ========================================
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data),
  verifyEmail: (token) => api.post('/auth/verify-email', { token }),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (data) => api.post('/auth/reset-password', data),
  changePassword: (data) => api.post('/auth/change-password', data),
};

// ========================================
// PETS API
// ========================================
export const petsAPI = {
  getAll: (params) => api.get('/pets', { params }),
  getOne: (id) => api.get(`/pets/${id}`),
  create: (data) => api.post('/pets', data),
  update: (id, data) => api.put(`/pets/${id}`, data),
  delete: (id) => api.delete(`/pets/${id}`),
  uploadImages: (id, formData) => api.post(`/pets/${id}/images`, formData),
  getMedical: (id) => api.get(`/pets/${id}/medical`),
  addMedical: (id, data) => api.post(`/pets/${id}/medical`, data),
  expressInterest: (id) => api.post(`/pets/${id}/interest`),
};

// ========================================
// RESCUE API
// ========================================
export const rescueAPI = {
  getAll: (params) => api.get('/rescue', { params }),
  getOne: (id) => api.get(`/rescue/${id}`),
  create: (data) => api.post('/rescue', data),
  update: (id, data) => api.put(`/rescue/${id}`, data),
  assign: (id, volunteerId) => api.put(`/rescue/${id}/assign`, { volunteer_id: volunteerId }),
  accept: (id) => api.put(`/rescue/${id}/accept`),
  complete: (id, notes) => api.put(`/rescue/${id}/complete`, { rescue_notes: notes }),
};

// ========================================
// ADOPTION API
// ========================================
export const adoptionAPI = {
  getAll: (params) => api.get('/adoptions', { params }),
  getOne: (id) => api.get(`/adoptions/${id}`),
  create: (data) => api.post('/adoptions', data),
  review: (id, data) => api.put(`/adoptions/${id}/review`, data),
  getMine: () => api.get('/adoptions/my'),
  withdraw: (id) => api.put(`/adoptions/${id}/withdraw`),
};

// ========================================
// LOST & FOUND API
// ========================================
export const lostFoundAPI = {
  getAll: (params) => api.get('/lost-found', { params }),
  getOne: (id) => api.get(`/lost-found/${id}`),
  create: (data) => api.post('/lost-found', data),
  update: (id, data) => api.put(`/lost-found/${id}`, data),
  delete: (id) => api.delete(`/lost-found/${id}`),
  findMatches: (id) => api.get(`/lost-found/${id}/matches`),
};

// ========================================
// DONATION API
// ========================================
export const donationAPI = {
  create: (data) => api.post('/donations', data),
  createRazorpayOrder: (amount) => api.post('/donations/razorpay/order', { amount }),
  verifyRazorpayPayment: (data) => api.post('/donations/razorpay/verify', data),
  getAll: () => api.get('/donations'),
  getMine: () => api.get('/donations/my'),
  getStats: () => api.get('/donations/stats'),
};

// ========================================
// USER API
// ========================================
export const userAPI = {
  getAll: (params) => api.get('/users', { params }),
  getOne: (id) => api.get(`/users/${id}`),
  update: (id, data) => api.put(`/users/${id}`, data),
  delete: (id) => api.delete(`/users/${id}`),
  getVolunteers: () => api.get('/users/volunteers'),
};

// ========================================
// ANALYTICS API
// ========================================
export const analyticsAPI = {
  getDashboard: () => api.get('/analytics/dashboard'),
  getPublicStats: () => api.get('/analytics/public-stats'),
  getNotifications: () => api.get('/analytics/notifications'),
  markRead: (id) => api.put(`/analytics/notifications/${id}/read`),
  markAllRead: () => api.put('/analytics/notifications/read-all'),
};

// ========================================
// CONTENT API
// ========================================
export const contentAPI = {
  submit: (data) => api.post('/content', data),
  getPending: () => api.get('/content/pending'),
  updateStatus: (id, status) => api.put(`/content/${id}/status`, { status }),
  getApproved: (topic) => api.get(`/content/approved/${topic}`),
};

export default api;
