import axios, { type AxiosInstance, type AxiosResponse, type InternalAxiosRequestConfig } from "axios";
import type { ApiResponse } from "../types";

const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000/api";

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem("auth_token");
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: unknown) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      localStorage.removeItem("auth_token");
    }
    return Promise.reject(error);
  }
);

export async function fetchVitals<T>(): Promise<ApiResponse<T>> {
  const response = await apiClient.get<ApiResponse<T>>("/vitals");
  return response.data;
}

export async function fetchProfile<T>(): Promise<ApiResponse<T>> {
  const response = await apiClient.get<ApiResponse<T>>("/profile");
  return response.data;
}

export async function fetchAlerts<T>(): Promise<ApiResponse<T>> {
  const response = await apiClient.get<ApiResponse<T>>("/alerts");
  return response.data;
}

export async function fetchAIAnalysis<T>(): Promise<ApiResponse<T>> {
  const response = await apiClient.get<ApiResponse<T>>("/ai-analysis");
  return response.data;
}

export { apiClient, API_BASE_URL };
