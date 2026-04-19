import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Attach JWT from localStorage on every request
axios.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem('nexus_user') || 'null');
  if (user?.token) config.headers.Authorization = `Bearer ${user.token}`;
  return config;
});

// ─── Auth ──────────────────────────────────────────────────
export const registerUser = (data) => axios.post(`${API_BASE}/auth/register`, data);
export const loginUser    = (data) => axios.post(`${API_BASE}/auth/login`, data);

// ─── Templates ─────────────────────────────────────────────
export const getTemplates    = ()       => axios.get(`${API_BASE}/templates`);
export const getTemplate     = (id)     => axios.get(`${API_BASE}/templates/${id}`);
export const createTemplate  = (data)   => axios.post(`${API_BASE}/templates`, data);
export const updateTemplate  = (id, d)  => axios.put(`${API_BASE}/templates/${id}`, d);
export const deleteTemplate  = (id)     => axios.delete(`${API_BASE}/templates/${id}`);
export const getStats        = ()       => axios.get(`${API_BASE}/templates/stats`);
export const sendEmail       = (data)   => axios.post(`${API_BASE}/templates/send-email`, data);
