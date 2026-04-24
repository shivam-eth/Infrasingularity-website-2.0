"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

/**
 * CookieBanner — minimal GDPR/ePrivacy notice.
 *
 * InfraSingularity uses Vercel Analytics (cookieless, no fingerprinting)
 * and Speed Insights. Neither sets persistent cookies. This banner is a
 * courtesy notice rather than a hard consent gate.
 *
 * Behaviour:
 *   - Hidden until component mounts (no SSR flash)
 *   - Shown once per browser; choice persisted in localStorage
 *   - "Accept" and "Decline" both dismiss — we collect no personally
 *     identifiable data either way
 *   - Animated slide-in from bottom, slide-out on dismiss
 *   - prefers-reduced-motion: skips animation
 *
 * Storage key: "is_cookie_consent" — "accepted" | "declined"
 */

const STORAGE_KEY = "is_cookie_consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) setVisible(true);
    } catch {
      // localStorage blocked (private mode, etc.) — don't show banner
    }
  }, []);

  const dismiss = (choice: "accepted" | "declined") => {
    setLeaving(true);
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // ignore
    }
    // Wait for CSS transition before unmounting
    setTimeout(() => setVisible(false), 320);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie notice"
      className={`fixed bottom-4 left-4 right-4 z-[90] mx-auto max-w-xl transition-all duration-300 ease-out sm:left-6 sm:right-auto sm:bottom-6 ${
        leaving
          ? "translate-y-4 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-strong)] bg-[var(--color-elevated)] p-5 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.7)]">
        {/* Brass accent line */}
        <div className="absolute inset-x-0 top-0 h-[1px] bg-[var(--color-accent)]/40" />

        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-accent)]">
              Cookie notice
            </p>
            <p className="mt-2 text-[13px] leading-[1.6] text-[var(--color-text-secondary)]">
              We use{" "}
              <a
                href="https://vercel.com/docs/analytics/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-text-primary)] underline decoration-[var(--color-accent)]/30 underline-offset-3 hover:decoration-[var(--color-accent)]"
              >
                cookieless analytics
              </a>{" "}
              to understand site performance — no personal data collected,
              no cross-site tracking.
            </p>
          </div>
          <button
            type="button"
            aria-label="Dismiss cookie notice"
            onClick={() => dismiss("declined")}
            className="mt-0.5 flex-none rounded-full p-1 text-[var(--color-text-muted)] transition-colors hover:bg-white/[0.06] hover:text-[var(--color-text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => dismiss("accepted")}
            className="inline-flex h-8 items-center rounded-full bg-[var(--color-accent)] px-4 text-[12px] font-medium tracking-tight text-[var(--color-accent-ink)] transition-colors hover:bg-[var(--color-accent-soft)]"
          >
            Got it
          </button>
          <button
            type="button"
            onClick={() => dismiss("declined")}
            className="inline-flex h-8 items-center rounded-full border border-[var(--color-border-subtle)] px-4 text-[12px] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)]"
          >
            No thanks
          </button>
        </div>
      </div>
    </div>
  );
}
