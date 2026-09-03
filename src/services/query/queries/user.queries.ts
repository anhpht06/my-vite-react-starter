import { createQueryKeys } from "@lukemorales/query-key-factory";
import { queryOptions } from "@tanstack/react-query";
import { userApi } from "@/services/api/user.api";

export const userKeys = createQueryKeys("users", {
  me: () => ({
    queryKey: ["me"],
    queryFn: () => userApi.getMe(),
  }),
  detail: (userId: string) => ({
    queryKey: [userId],
    queryFn: () => userApi.getDetail(userId),
  }),
});

export const userQueries = {
  me: () =>
    queryOptions({
      ...userKeys.me(),
      staleTime: 5 * 60 * 1000,
    }),

  detail: (userId: string, enabled: boolean = true) =>
    queryOptions({
      ...userKeys.detail(userId),
      enabled: !!userId && enabled,
      staleTime: 10 * 60 * 1000,
    }),
};
