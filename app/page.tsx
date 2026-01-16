import Link from "next/link";

export default function HomePage() {
  return (
    <div className="from-gray-50 to-gray-100 dark:from-neutral-900 dark:to-neutral-950 transition-colors duration-300 h-full">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-6 py-20 text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Modern E-Commerce Experience
        </h1>

        <p className="mx-auto mb-8 max-w-2xl text-sm text-black/60 dark:text-white/60">
          A production-ready Next.js application showcasing authentication,
          protected routes, server-side rendering, and clean frontend architecture.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            href="/products"
            className="rounded-lg bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-black/90 dark:bg-white dark:text-black dark:hover:bg-white/90"
          >
            Browse Products
          </Link>

          <Link
            href="/login"
            className="rounded-lg border border-black/10 px-6 py-3 text-sm font-medium transition hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10"
          >
            Login
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            title="Next.js App Router"
            description="Built using the latest App Router with Server Components for better performance and SEO."
          />

          <FeatureCard
            title="Secure Authentication"
            description="Cookie-based authentication with protected routes and middleware."
          />

          <FeatureCard
            title="Scalable Architecture"
            description="Clean separation of UI, state management, services, and routing."
          />
        </div>
      </section>
    </div>
  );
}

function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-black/5 dark:border-white/10 bg-white dark:bg-neutral-900 p-6 shadow-sm transition hover:shadow-md">
      <h3 className="mb-2 text-lg font-semibold">{title}</h3>
      <p className="text-sm text-black/60 dark:text-white/60">
        {description}
      </p>
    </div>
  );
}
