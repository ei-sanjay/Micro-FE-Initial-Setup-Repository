// Utility functions

import apiClient from '@/services/api';

/**
 * Formats a date string to a readable format
 */
export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
}

/**
 * Debounce function to limit function calls
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };

    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(later, wait);
  };
}

/**
 * Capitalizes the first letter of a string
 */
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function setHeaders(
  token: string,
  tenantId: string,
  appId: string,
  appVersion: string
): void {
  const localStorageToken = localStorage.getItem('vmsAuthToken');
  apiClient.defaults.headers.common.Authorization = `Bearer ${token || localStorageToken}`;
  apiClient.defaults.headers.common['X-Tenant-Id'] = tenantId;
  apiClient.defaults.headers.common['X-App-Id'] = appId;
  apiClient.defaults.headers.common['X-Client-Version'] = appVersion;
}
