import axios, { type AxiosInstance, type AxiosResponse } from 'axios';

// Create axios instance with default configuration
const apiClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (request) => {
    const token = (request.headers?.Authorization as string)?.split(' ')[1];
    const tenantId = request.headers?.['X-Tenant-Id'];
    const appId = request.headers?.['X-App-Id'];
    const appVersion = request.headers?.['X-Client-Version'];
    if (!token || !tenantId || !appId || !appVersion) {
      return Promise.reject(new Error('Missing headers'));
    }
    return request;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;
