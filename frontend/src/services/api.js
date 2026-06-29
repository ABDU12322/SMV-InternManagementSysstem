import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
  
// Auth API calls
export const authAPI = {
  login: (username, password) => api.post('/auth/login', { username, password }),
  register: (username, password, email) => api.post('/auth/register', { username, password, email }),
};

// Interns API calls
export const internsAPI = {
  getAllInterns: (department, search) => api.get('/interns', { params: { department, search } }),
  getInternById: (id) => api.get(`/interns/${id}`),
  createIntern: (data) => api.post('/interns', data),
  updateIntern: (id, data) => api.put(`/interns/${id}`, data),
  deleteIntern: (id) => api.delete(`/interns/${id}`),
  markAttendance: (id) => api.post(`/interns/${id}/attendance`),
  getStatistics: () => api.get('/interns/stats'),
};

// Tasks API calls
export const tasksAPI = {
  getAllTasks: (status, intern_id) => api.get('/tasks', { params: { status, intern_id } }),
  getTaskById: (id) => api.get(`/tasks/${id}`),
  createTask: (data) => api.post('/tasks', data),
  updateTask: (id, data) => api.put(`/tasks/${id}`, data),
  updateTaskStatus: (id, status) => api.patch(`/tasks/${id}/status`, { status }),
  deleteTask: (id) => api.delete(`/tasks/${id}`),
};

export default api;
