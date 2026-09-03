import { axiosInstance } from "@/services/axios/axios.instance";
import { API_ENDPOINTS } from "@/constants/api-endpoints";

// --- TYPES ---
export type UserResponse = {
  list: unknown[];
  roles: string[];
  [key: string]: unknown; // Chấp nhận các trường khác từ BE
};

// --- ANTI-CORRUPTION LAYER (MAPPER) ---
// Gọt giũa dữ liệu thuần Javascript/Typescript
const mapUserResponse = (data: unknown): UserResponse => {
  // Kiểm tra nếu data bị null/undefined hoặc không phải là object
  if (!data || typeof data !== "object") {
    return { list: [], roles: [] };
  }

  // Ép kiểu an toàn (Safe Casting) để truy cập các thuộc tính bên trong
  const safeData = data as Record<string, unknown>;

  return {
    ...safeData, // Giữ nguyên các trường khác (id, name, email...)

    // Nếu list không phải mảng, ép về mảng rỗng
    list: Array.isArray(safeData.list) ? safeData.list : [],

    // Nếu roles không phải mảng, ép về mảng rỗng
    roles: Array.isArray(safeData.roles) ? (safeData.roles as string[]) : [],
  };
};

// --- API FETCHER LAYER ---
export const userApi = {
  /**
   * Lấy thông tin cá nhân (Me)
   */
  getMe: async (): Promise<UserResponse> => {
    const response = await axiosInstance.get(API_ENDPOINTS.USERS.ME);

    // Đưa data qua Trạm kiểm lâm (Mapper)
    const safeData = mapUserResponse(response.data);

    // Nếu bạn muốn log Sentry khi dữ liệu BE bị sai, có thể chèn if kiểm tra ở đây.

    return safeData;
  },

  /**
   * Lấy chi tiết User theo ID
   */
  getDetail: async (userId: string): Promise<UserResponse> => {
    const response = await axiosInstance.get(API_ENDPOINTS.USERS.PROFILE(userId));

    // Đưa data qua Trạm kiểm lâm (Mapper)
    const safeData = mapUserResponse(response.data);

    return safeData;
  },
};
