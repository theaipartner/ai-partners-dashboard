"use client";

import type { ReactNode } from "react";

type ErrorOverlayProps = {
  error: string | null;
  fallbackMessage?: ReactNode;
  onRetry?: (() => void) | null;
  retryLabel?: string;
};

export function ErrorOverlay({
  error,
  fallbackMessage,
  onRetry,
  retryLabel,
}: ErrorOverlayProps) {
  if (!error && !fallbackMessage) {
    return null;
  }

  const content = error ?? fallbackMessage;

  if (!content) {
    return null;
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex h-full w-full flex-col justify-center rounded-[inherit] bg-[#0A0A0A]/95 p-6 text-center backdrop-blur-xl">
      <div className="pointer-events-auto mx-auto w-full max-w-md rounded-2xl border border-white/[0.08] bg-white/[0.03] px-6 py-8 backdrop-blur-2xl backdrop-saturate-150 shadow-2xl">
        <div className="mb-4 text-base font-medium text-white/90 whitespace-pre-wrap">{content}</div>
        {error && onRetry ? (
          <button
            type="button"
            className="mt-2 inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-medium text-black shadow-lg transition-all hover:bg-white/90 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
            onClick={onRetry}
          >
            {retryLabel ?? "Restart chat"}
          </button>
        ) : null}
      </div>
    </div>
  );
}
