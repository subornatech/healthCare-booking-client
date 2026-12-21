import type { AxiosRequestConfig } from "axios";
import { apiClient } from "@/lib/api/client";

/**
 * Central API service used by feature modules. UI components should call a
 * typed feature service, never Axios directly.
 */
export const apiService = {
  get<T>(path: string, config?: AxiosRequestConfig) {
    return apiClient.get<T>(path, config);
  },

  post<T>(path: string, data?: unknown, config?: AxiosRequestConfig) {
    return apiClient.post<T>(path, data, config);
  },

  put<T>(path: string, data?: unknown, config?: AxiosRequestConfig) {
    return apiClient.put<T>(path, data, config);
  },

  patch<T>(path: string, data?: unknown, config?: AxiosRequestConfig) {
    return apiClient.patch<T>(path, data, config);
  },

  delete<T>(path: string, config?: AxiosRequestConfig) {
    return apiClient.delete<T>(path, config);
  },
} as const;
