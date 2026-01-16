"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { logout } from "../../store/auth/authSlice";

export default function Header() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const { isAuthenticated } = useAppSelector((state) => state.auth);

  // Static cart count for now (will be dynamic later)
  const cartCount = 0;

  const handleLogout = async () => {
    await dispatch(logout());
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 dark:border-white/10 bg-white dark:bg-neutral-900">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        {/* Left: Logo */}
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight"
        >
          NextStore
        </Link>

        {/* Right: Menu */}
        <nav className="flex items-center gap-6">
          <Link
            href="/products"
            className="text-sm font-medium hover:underline"
          >
            All Products
          </Link>

          {/* Cart (clickable) */}
          {isAuthenticated && (
            <Link
              href="/cart"
              className="relative text-sm font-medium"
              aria-label="Cart"
            >
              🛒
              <span className="absolute -right-3 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs text-white dark:bg-white dark:text-black">
                {cartCount}
              </span>
            </Link>
          )}

          {/* Logout (only when logged in) */}
          {isAuthenticated && (
            <button
              onClick={handleLogout}
              className="rounded-lg bg-black px-3 py-1.5 text-sm text-white transition hover:bg-black/90 dark:bg-white dark:text-black dark:hover:bg-white/90"
            >
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
