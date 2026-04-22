"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // eslint-disable-next-line no-console
    console.error(error);
  }, [error]);

  return (
    <main
      id="main"
      className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--color-accent)]">
        § Error
      </div>
      <h1 className="mt-4 font-display text-4xl font-medium tracking-tight sm:text-5xl">
        Something broke on our side.
      </h1>
      <p className="mt-4 max-w-md text-[var(--color-text-secondary)]">
        We&apos;ve logged it. Try again, or head back to the homepage.
      </p>
      <div className="mt-8 flex gap-3">
        <button
          onClick={reset}
          className="rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-sm font-medium text-[#0a0a0a] hover:opacity-90"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-full border border-[var(--color-border-subtle)] px-5 py-2.5 text-sm font-medium text-[var(--color-text-primary)] hover:border-[var(--color-border-strong)]"
        >
          Go home
        </Link>
      </div>
      {error.digest && (
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
          ref · {error.digest}
        </p>
      )}
    </main>
  );
}
