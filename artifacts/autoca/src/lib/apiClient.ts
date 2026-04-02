import axios from 'axios';

const apiClient = axios.create({ baseURL: '/api' });

apiClient.interceptors.request.use(config => {
  const stored = localStorage.getItem('autoca_user');
  if (stored) {
    try {
      const { token } = JSON.parse(stored);
      if (token) config.headers.Authorization = `Bearer ${token}`;
    } catch (e) {
      console.error('Failed to parse autoca_user', e);
    }
  }
  return config;
});

export default apiClient;
