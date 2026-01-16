"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to monitoring service if needed
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-neutral-900 dark:to-neutral-950 px-4 transition-colors duration-300">
      <div className="w-full max-w-md rounded-2xl border border-black/5 dark:border-white/10 bg-white dark:bg-neutral-900 p-8 text-center shadow-lg">
        <h1 className="mb-2 text-2xl font-semibold">
          Something went wrong
        </h1>

        <p className="mb-6 text-sm text-black/60 dark:text-white/60">
          An unexpected error occurred. Please try again.
        </p>

        <button
          onClick={reset}
          className="rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:bg-black/90 active:scale-[0.98] dark:bg-white dark:text-black dark:hover:bg-white/90"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
