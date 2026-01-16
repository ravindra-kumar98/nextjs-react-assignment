import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-neutral-900 dark:to-neutral-950 px-4 text-center transition-colors duration-300">
      <h1 className="mb-2 text-6xl font-bold tracking-tight">404</h1>

      <p className="mb-6 max-w-md text-sm text-black/60 dark:text-white/60">
        The page you are looking for does not exist or may have been moved.
      </p>

      <Link
        href="/"
        className="rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:bg-black/90 active:scale-[0.98] dark:bg-white dark:text-black dark:hover:bg-white/90"
      >
        Go back home
      </Link>
    </div>
  );
}
