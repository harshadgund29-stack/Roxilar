import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Automatically attach JWT token to every request if user is logged in
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Helper functions to manage login session in localStorage
export function saveAuthData(data) {
  localStorage.setItem('token', data.token);
  localStorage.setItem(
    'user',
    JSON.stringify({
      id: data.id,
      name: data.name,
      email: data.email,
      address: data.address,
      role: data.role
    })
  );
}

export function getStoredUser() {
  const rawUser = localStorage.getItem('user');
  if (!rawUser) {
    return null;
  }
  try {
    return JSON.parse(rawUser);
  } catch (e) {
    return null;
  }
}

export function clearAuthData() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

export default api;
