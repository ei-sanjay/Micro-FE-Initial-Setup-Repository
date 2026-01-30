// Application configuration

export const config = {
  app: {
    name: 'Web Shared Modules',
    version: '1.0.0',
  },
  api: {
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: 10000,
  },
} as const;
