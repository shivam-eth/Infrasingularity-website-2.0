"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MessageSquare } from "lucide-react";

export function StickyContact() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 800);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Link
      href="/contact"
      aria-label="Talk to us"
      className={`fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-card)]/90 px-4 py-3 text-sm font-medium text-[var(--color-text-primary)] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)] backdrop-blur-md transition-all duration-300 hover:border-[var(--color-accent)]/50 hover:text-[var(--color-accent)] md:flex ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <MessageSquare className="h-4 w-4" />
      Talk to us
    </Link>
  );
}
