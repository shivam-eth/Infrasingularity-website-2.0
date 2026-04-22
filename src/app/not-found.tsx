import Link from "next/link";

export const metadata = {
  title: "Not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main
      id="main"
      className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--color-accent)]">
        § 404
      </div>
      <h1 className="mt-4 font-display text-4xl font-medium tracking-tight sm:text-5xl">
        That route isn&apos;t on our network.
      </h1>
      <p className="mt-4 max-w-md text-[var(--color-text-secondary)]">
        The page you&apos;re looking for doesn&apos;t exist — or hasn&apos;t launched yet.
      </p>
      <div className="mt-8 flex gap-3">
        <Link
          href="/"
          className="rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-sm font-medium text-[#0a0a0a] hover:opacity-90"
        >
          Back to home
        </Link>
        <Link
          href="/infrastructure"
          className="rounded-full border border-[var(--color-border-subtle)] px-5 py-2.5 text-sm font-medium text-[var(--color-text-primary)] hover:border-[var(--color-border-strong)]"
        >
          Explore infrastructure
        </Link>
      </div>
    </main>
  );
}
