import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request Interceptor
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

// Response Interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Check if it's a 401 Unauthorized error from our backend auth
    if (error.response && error.response.status === 401) {
      // Only treat as auth failure if:
      // 1. It's from an auth endpoint OR
      // 2. The error message indicates credential validation failure
      const isAuthEndpoint = error.config.url.includes('/auth/');
      const isCredentialError = error.response.data?.detail?.includes('Could not validate credentials');
      
      // Don't redirect if we are already on the login/register page
      const isAuthPage = window.location.pathname === '/login' || window.location.pathname === '/register';
      
      if ((isAuthEndpoint || isCredentialError) && !isAuthPage) {
        console.warn('Authentication failed, logging out...');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login?expired=true';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
