import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import { env } from "@/config/env";
import { handleUnauthorizedWithoutRefresh, handleErrorToast } from "../../helpers/axios.helpers";

export const axiosInstance = axios.create({
  baseURL: env.apiUrl,
  timeout: 10000,
  withCredentials: true,
});

// --- INTERCEPTORS ---
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string }>) => {
    if (error.response) {
      const { status } = error.response;

      if (status === 401) {
        return handleUnauthorizedWithoutRefresh({
          error,
          request: axiosInstance,
          supportsRefreshToken: false, // Set thành true và truyền refreshAccessToken khi bạn tích hợp Refresh Token
        });
      } else {
        handleErrorToast(error);
      }
    } else {
      // toast.error('Lỗi kết nối mạng!');
      console.error("Lỗi kết nối mạng!");
    }

    return Promise.reject(error);
  }
);
