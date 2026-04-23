"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";

const links = [
  { label: "Validators", href: "/validators" },
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "Agentic", href: "/agentic" },
  { label: "Security", href: "/security" },
  { label: "Networks", href: "/networks" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile sheet is open
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-[var(--color-border-subtle)] bg-[rgba(7,8,11,0.85)] backdrop-blur-md"
          : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex min-h-[44px] shrink-0 items-center gap-2"
        >
          <div className="relative h-6 w-6">
            <div className="absolute inset-0 rounded-full bg-[var(--color-accent)]/20" />
            <div className="absolute inset-[3px] rounded-full bg-[var(--color-accent)]/80" />
            <div className="absolute inset-[6px] rounded-full bg-canvas" />
          </div>
          <span className="font-display text-[15px] font-medium tracking-tight">
            InfraSingularity
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="flex min-h-[44px] items-center rounded-full px-3 text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* ⌘K hint — opens the CommandPalette. Keyboard-first users
              already know the shortcut; this is for the rest. */}
          <button
            type="button"
            aria-label="Open command palette"
            onClick={() => window.dispatchEvent(new CustomEvent("cmdk:open"))}
            className="hidden items-center gap-1.5 rounded-full border border-[var(--color-border-subtle)] px-3 py-1.5 font-mono text-[11px] text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)] md:inline-flex"
          >
            <span>Search</span>
            <kbd className="rounded bg-[var(--color-card)] px-1.5 py-0.5 text-[10px]">
              ⌘K
            </kbd>
          </button>

          <Button
            href="/contact"
            variant="primary"
            icon={false}
            className="hidden px-4 py-2 text-xs md:inline-flex"
          >
            Talk to us
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)] md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      <div
        id="mobile-nav"
        className={cn(
          "md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out",
          open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="flex flex-col gap-1 border-t border-[var(--color-border-subtle)] px-4 py-4">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-[48px] items-center rounded-lg px-3 text-[15px] text-[var(--color-text-primary)] transition-colors hover:bg-white/[0.04]"
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-3 flex flex-col gap-2">
            <Button
              href="/contact"
              variant="primary"
              className="w-full justify-center"
              icon={false}
            >
              Talk to us
            </Button>
            <Button
              href="/contact"
              variant="secondary"
              className="w-full justify-center"
              icon={false}
            >
              Contact
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
