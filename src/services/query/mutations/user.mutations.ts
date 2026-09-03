import { mutationOptions } from "@tanstack/react-query";
import { axiosInstance } from "@/services/axios/axios.instance";
import { API_ENDPOINTS } from "@/constants/api-endpoints";

export const userMutationKeys = {
  all: ["users-mutations"] as const,
  login: () => [...userMutationKeys.all, "login"] as const,
  logout: () => [...userMutationKeys.all, "logout"] as const,
  updateProfile: () => [...userMutationKeys.all, "update-profile"] as const,
  changePassword: () => [...userMutationKeys.all, "change-password"] as const,
};

export const userMutationOptions = {
  login: () =>
    mutationOptions({
      mutationKey: userMutationKeys.login(),
      mutationFn: async (credentials: { email: string; password: string }) => {
        const response = await axiosInstance.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
        return response.data;
      },
      onError: (error) => console.error("Login error:", error),
    }),

  logout: () =>
    mutationOptions({
      mutationKey: userMutationKeys.logout(),
      mutationFn: async () => {
        const response = await axiosInstance.post(API_ENDPOINTS.AUTH.LOGOUT);
        return response.data;
      },
      onError: (error) => console.error("Logout error:", error),
    }),

  updateProfile: () =>
    mutationOptions({
      mutationKey: userMutationKeys.updateProfile(),
      mutationFn: async (data: { name: string; avatar?: string }) => {
        const response = await axiosInstance.put(API_ENDPOINTS.USERS.ME, data);
        return response.data;
      },
      onError: (error) => console.error("Update profile error:", error),
    }),

  changePassword: () =>
    mutationOptions({
      mutationKey: userMutationKeys.changePassword(),
      mutationFn: async (data: { oldPassword: string; newPassword: string }) => {
        const response = await axiosInstance.post(`${API_ENDPOINTS.USERS.ME}/password`, data);
        return response.data;
      },
      onError: (error) => console.error("Change password error:", error),
    }),
};
