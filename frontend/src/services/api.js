import axios from 'axios';

// Use relative URL in production (same origin), or localhost in development
const API_URL = process.env.REACT_APP_API_URL || '';

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Expert APIs
export const getExperts = (page = 1, limit = 10, search = '', category = '') => 
  api.get(`/experts?page=${page}&limit=${limit}&search=${search}&category=${category}`);

export const getExpertById = (id) => api.get(`/experts/${id}`);

export const getCategories = () => api.get('/experts/categories');

// Booking APIs
export const createBooking = (data) => api.post('/bookings', data);

export const getBookingsByEmail = (email) => api.get(`/bookings?email=${email}`);

export const updateBookingStatus = (id, status) => 
  api.patch(`/bookings/${id}/status`, { status });

export default api;
