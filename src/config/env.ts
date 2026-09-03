/**
 * Type-safe environment variables validation.
 * Có thể sử dụng `zod` để validate chặt chẽ hơn trong thực tế.
 */

export const env = {
  //  nên luôn được định nghĩa trong .env
  apiUrl: import.meta.env.VITE_PUBLIC_API_URL || "http://localhost:8080/api",
  isProduction: import.meta.env.VITE_NODE_ENV === "production",
};
