import type { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from "axios";
import { ROUTES } from "@/constants/routes";
import { API_ENDPOINTS } from "@/constants/api-endpoints";
// import { toast } from 'react-toastify';

// --- STATE VARIABLES ---
let isRefreshing = false;
let hasShownSessionExpiredToast = false;
let failedQueue: { resolve: (token: string) => void; reject: (error: unknown) => void }[] = [];

export const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token as string);
    }
  });
  failedQueue = [];
};

// --- LOGOUT LOGIC ---
export const forceLogout = (error: AxiosError) => {
  // clearAllStores(); // Xoá zustand stores tại đây
  isRefreshing = false;

  if (!hasShownSessionExpiredToast) {
    hasShownSessionExpiredToast = true;
    // toast.warning("Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.");
    console.warn("Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.");
  }

  if (typeof window !== "undefined" && window.location.pathname !== ROUTES.LOGIN) {
    window.location.replace(ROUTES.LOGIN);
  }

  return Promise.reject(error);
};

// --- UNAUTHORIZED LOGIC ---
interface HandleUnauthorizedParams {
  error: AxiosError;
  request: AxiosInstance;
  supportsRefreshToken?: boolean;
  refreshAccessToken?: () => Promise<string>;
  refreshTokenEndpoint?: string;
}

export const handleUnauthorizedWithoutRefresh = async ({
  error,
  request,
  supportsRefreshToken = false,
  refreshAccessToken,
  refreshTokenEndpoint = API_ENDPOINTS.AUTH.REFRESH,
}: HandleUnauthorizedParams) => {
  const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

  if (!originalRequest) return Promise.reject(error);

  if (!supportsRefreshToken) return forceLogout(error);

  if (originalRequest._retry) return Promise.reject(error);

  const url = originalRequest.url || "";
  const isRefreshTokenEndpoint = url.includes(refreshTokenEndpoint);

  // Refresh endpoint itself failed => session is fully expired.
  if (isRefreshTokenEndpoint) {
    processQueue(error, null);
    return forceLogout(error);
  }

  if (isRefreshing) {
    return new Promise<string | null>((resolve, reject) => {
      failedQueue.push({ resolve, reject });
    })
      .then((token) => {
        if (token && originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return request(originalRequest);
        }
        return Promise.reject(error);
      })
      .catch((queueError) => Promise.reject(queueError));
  }

  originalRequest._retry = true;
  isRefreshing = true;

  try {
    if (!refreshAccessToken) throw new Error("Refresh token handler is not configured.");

    const accessToken = await refreshAccessToken();
    hasShownSessionExpiredToast = false;
    processQueue(null, accessToken);
    isRefreshing = false;

    if (accessToken && originalRequest.headers) {
      originalRequest.headers.Authorization = `Bearer ${accessToken}`;
      return request(originalRequest);
    }

    return Promise.reject(error);
  } catch (refreshError) {
    processQueue(refreshError, null);
    isRefreshing = false;
    return forceLogout(error);
  }
};

// --- ERROR TOAST LOGIC ---
export const handleErrorToast = (error: AxiosError<{ message?: string }>) => {
  const message = error.response?.data?.message || "Có lỗi xảy ra, vui lòng thử lại sau.";
  // toast.error(message);
  console.error("API Error:", message);
};
