"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-[var(--color-border-subtle)] bg-[rgba(7,8,11,0.7)] backdrop-blur-md"
          : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="flex min-h-[44px] items-center gap-2">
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
          <Button href="/contact" variant="secondary" icon={false} className="px-4 py-2 text-xs">
            Contact
          </Button>
          <Button href="/contact" variant="primary" className="hidden sm:inline-flex px-4 py-2 text-xs">
            Talk to us
          </Button>
        </div>
      </div>
    </header>
  );
}
