import { mergeQueryKeys } from "@lukemorales/query-key-factory";
import { userKeys } from "./user.queries";

// Gộp tất cả các query key factories thành một object tổng (hub)
export const queryKeys = mergeQueryKeys(
  userKeys
  // Thêm các domains khác vào đây: productKeys, cartKeys, ...
);
