export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    LOGOUT: "/auth/logout",
    REFRESH: "/auth/refresh",
  },
  USERS: {
    ME: "/users/me",
    PROFILE: (id: string) => `/users/${id}`,
  },
} as const;
