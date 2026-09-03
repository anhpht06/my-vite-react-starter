import { QueryClient } from "@tanstack/react-query";

export function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000, // Dữ liệu được coi là fresh trong 1 phút
        gcTime: 5 * 60 * 1000, // Dữ liệu cache tồn tại trong 5 phút
        retry: 1, // Thử lại 1 lần nếu fetch lỗi
        refetchOnWindowFocus: false, // Không tự refetch khi focus lại trình duyệt
      },
      mutations: {
        onError: (error) => {
          // Bắt lỗi mutation ở mức global (có thể tích hợp Sentry)
          // import * as Sentry from '@sentry/nextjs';
          // Sentry.captureException(error);
          console.error("Mutation global error:", error);
        },
      },
    },
  });
}

let browserQueryClient: QueryClient | undefined = undefined;

export function getQueryClient() {
  if (typeof window === "undefined") {
    // Trên server luôn tạo một QueryClient mới
    return makeQueryClient();
  } else {
    // Trên client, sử dụng singleton để tránh tạo lại QueryClient mỗi lần re-render
    if (!browserQueryClient) browserQueryClient = makeQueryClient();
    return browserQueryClient;
  }
}
