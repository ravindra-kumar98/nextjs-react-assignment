export default function Footer() {
    return (
      <footer className="border-t border-black/5 dark:border-white/10 bg-white dark:bg-neutral-900">
        <div className="mx-auto max-w-7xl px-4 py-6 text-center">
          <p className="text-xs text-black/60 dark:text-white/60">
            © {new Date().getFullYear()} NextStore. All rights reserved.
          </p>
        </div>
      </footer>
    );
  }
  