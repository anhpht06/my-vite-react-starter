"use client";

import { env } from "@/config/env";
import { AlertTriangle, Home, RefreshCw, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";

const AUTO_RELOAD_SECONDS = 15;

export interface AppErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
  onReportError?: (error: Error & { digest?: string }) => void;
  forceShowStack?: boolean;
}

export function AppError({ error, reset, onReportError, forceShowStack }: AppErrorProps) {
  const [currentUrl, setCurrentUrl] = useState("Không xác định");
  const [reportedAt, setReportedAt] = useState("");
  const [secondsUntilReload, setSecondsUntilReload] = useState(AUTO_RELOAD_SECONDS);

  const errorName = error?.name || "Error";
  const errorMessage =
    typeof error?.message === "string" && error.message.length > 0
      ? error.message
      : "Không có thông tin lỗi.";
  const errorCode = error?.digest || "APP_RUNTIME_ERROR";

  const isDev = !env.isProduction;
  const showStack =
    forceShowStack || (isDev && typeof error?.stack === "string" && error.stack.length > 0);

  const isChunkLoadError =
    errorName === "ChunkLoadError" ||
    errorMessage.includes("ChunkLoadError") ||
    errorMessage.includes("Loading chunk");

  useEffect(() => {
    console.error("[app-error]", error);
    try {
      if (onReportError) {
        onReportError(error);
      }
      // Sentry tracking will hook here
    } catch (reportError) {
      console.error("[app-error-report-failed]", reportError);
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrentUrl(window.location.href);
    setReportedAt(new Date().toLocaleString("vi-VN"));
  }, [error, onReportError]);

  useEffect(() => {
    if (!isChunkLoadError) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSecondsUntilReload(AUTO_RELOAD_SECONDS);

    const countdownId = window.setInterval(() => {
      setSecondsUntilReload((seconds) => Math.max(seconds - 1, 0));
    }, 1000);
    const reloadId = window.setTimeout(() => {
      window.location.reload();
    }, AUTO_RELOAD_SECONDS * 1000);

    return () => {
      window.clearInterval(countdownId);
      window.clearTimeout(reloadId);
    };
  }, [isChunkLoadError, error]);

  if (isChunkLoadError) {
    return (
      <main className="flex min-h-[calc(100vh-96px)] items-center justify-center bg-[#F6F8FC] px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        <section className="w-full max-w-2xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_18px_60px_rgba(15,23,42,0.10)]">
          <div className="h-1.5 bg-red-600" />

          <div className="px-5 py-6 sm:px-8 sm:py-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600 sm:h-14 sm:w-14">
                <AlertTriangle className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold tracking-[0.14em] text-red-700 uppercase">
                  Thông báo hệ thống
                </p>
                <h1 className="mt-2 text-2xl leading-tight font-bold text-slate-950 sm:text-3xl">
                  Hệ thống đang bảo trì
                </h1>
                <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
                  Hệ thống đang được cập nhật hoặc bảo trì ngắn hạn. Bạn có thể tải lại trang để
                  kiểm tra trạng thái mới nhất.
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Nếu sau khi tải lại vẫn thấy thông báo này, vui lòng chờ thêm ít phút rồi thử lại.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:grid-cols-[1fr_auto] sm:items-center">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-900">
                  Đang tự kiểm tra lại hệ thống
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Trang sẽ tự tải lại sau{" "}
                  <span className="font-semibold text-red-700">{secondsUntilReload}</span> giây.
                </p>
              </div>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-red-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-red-700 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:outline-none sm:w-auto"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                Tải lại ngay
              </button>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-96px)] bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <section className="mx-auto grid min-h-[70vh] w-full max-w-5xl grid-cols-1 items-center gap-6 overflow-hidden lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <aside className="min-w-0 overflow-hidden rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-1 border-b border-slate-200 pb-4">
            <p className="text-sm font-semibold text-slate-950">Thông tin lỗi</p>
            <p className="text-xs text-slate-500">Chụp màn hình phần này để gửi đội kỹ thuật.</p>
          </div>

          <dl className="mt-4 grid gap-3 text-sm">
            <div className="min-w-0 rounded-md bg-slate-50 p-3">
              <dt className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                Mã lỗi
              </dt>
              <dd className="mt-1 font-mono text-sm break-all text-red-700">{errorCode}</dd>
            </div>
            <div className="min-w-0 rounded-md bg-slate-50 p-3">
              <dt className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                Loại lỗi
              </dt>
              <dd className="mt-1 font-medium wrap-break-word text-slate-900">{errorName}</dd>
            </div>
            <div className="min-w-0 rounded-md bg-slate-50 p-3">
              <dt className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                Thông báo
              </dt>
              <dd className="mt-1 wrap-break-word text-slate-900">{errorMessage}</dd>
            </div>
            <div className="min-w-0 rounded-md bg-slate-50 p-3">
              <dt className="text-xs font-semibold tracking-wide text-slate-500 uppercase">URL</dt>
              <dd className="mt-1 min-w-0 break-all text-slate-900">{currentUrl}</dd>
            </div>
            <div className="min-w-0 rounded-md bg-slate-50 p-3">
              <dt className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                Thời gian
              </dt>
              <dd className="mt-1 text-slate-900">{reportedAt || "Đang xác định"}</dd>
            </div>
          </dl>

          {showStack ? (
            <div className="mt-4 min-w-0 rounded-md border border-slate-200 bg-slate-950 p-3 text-white">
              <p className="text-sm font-semibold">Stack trace</p>
              <pre className="mt-3 block max-h-56 w-full max-w-full min-w-0 overflow-auto rounded bg-slate-900 p-3 text-[11px] leading-5 [overflow-wrap:anywhere] break-all whitespace-pre-wrap text-slate-200 sm:text-xs">
                {error.stack}
              </pre>
            </div>
          ) : null}
        </aside>

        <div className="min-w-0 rounded-lg border border-red-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </div>

          <p className="mt-6 text-sm font-semibold tracking-wide text-red-700 uppercase">
            Lỗi ứng dụng
          </p>
          <h1 className="mt-2 text-2xl leading-tight font-bold text-slate-950 sm:text-3xl">
            Hệ thống đang gặp sự cố
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
            Nội dung không thể hiển thị ở thời điểm hiện tại. Vui lòng thử lại hoặc tải lại trang.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-red-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-red-700 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:outline-none"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Thử lại
            </button>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:outline-none"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Tải lại trang
            </button>
            <button
              type="button"
              onClick={() => {
                window.location.href = window.location.origin + "/";
              }}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:outline-none"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              Trang chủ
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
