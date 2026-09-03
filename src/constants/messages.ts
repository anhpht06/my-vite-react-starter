export const ERROR_MESSAGES = {
  NETWORK_ERROR: "Lỗi kết nối mạng. Vui lòng kiểm tra lại.",
  UNAUTHORIZED: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",
  INTERNAL_SERVER_ERROR: "Có lỗi xảy ra từ máy chủ. Đội ngũ kỹ thuật đã được thông báo.",
  UNKNOWN: "Đã xảy ra lỗi không xác định. Vui lòng thử lại sau.",
} as const;

export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: "Đăng nhập thành công!",
  UPDATE_SUCCESS: "Cập nhật thông tin thành công.",
} as const;
