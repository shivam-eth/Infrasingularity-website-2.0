"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  ArrowRight,
  Activity,
  Shield,
  Cpu,
  Network,
  Mail,
  FileText,
  Rocket,
  Radio,
} from "lucide-react";

/**
 * CommandPalette — ⌘K / Ctrl+K navigation + quick actions.
 *
 * Linear-tier keyboard interaction. Signals tech craft to the
 * technical buyers who actually open this app at 2am.
 *
 * Shortcuts:
 *   ⌘K / Ctrl+K  toggle open
 *   Esc          close
 *   ↑ ↓          navigate results
 *   Enter        execute
 */

type Action = {
  id: string;
  label: string;
  hint?: string;
  kind: "navigate" | "external" | "scroll";
  href?: string;
  target?: string; // anchor id for "scroll"
  icon: React.ComponentType<{ className?: string }>;
  keywords?: string;
};

const ACTIONS: Action[] = [
  // Navigation
  { id: "home",          label: "Home",                         kind: "navigate", href: "/",                    icon: ArrowRight, keywords: "landing index" },
  { id: "validators",    label: "Validator Operations",         kind: "navigate", href: "/validators",          icon: Shield,     keywords: "staking slashing hsm" },
  { id: "infrastructure",label: "Infrastructure",               kind: "navigate", href: "/infrastructure",      icon: Cpu,        keywords: "rpc nodes clusters" },
  { id: "agentic",       label: "Agentic Infrastructure",       kind: "navigate", href: "/agentic",             icon: Rocket,     keywords: "agents intent round trip" },
  { id: "status",        label: "Live Status",                  hint: "Live",    kind: "navigate", href: "/status",              icon: Radio,      keywords: "uptime latency blocks ops desk" },
  { id: "security",      label: "Security Brief",               kind: "navigate", href: "/security",            icon: Shield,     keywords: "hsm audit compliance security" },
  { id: "networks",      label: "Networks",                     kind: "navigate", href: "/networks",            icon: Network,    keywords: "ethereum base solana canton" },

  // Scroll jumps (home page anchors)
  { id: "proof",         label: "See live SLA",                 hint: "Jump",    kind: "scroll",   target: "proof",  icon: Activity,  keywords: "uptime slashing sla proof table" },
  { id: "faq",           label: "FAQ",                          hint: "Jump",    kind: "scroll",   target: "faq",    icon: FileText,  keywords: "questions answers" },
  { id: "agenticSection",label: "Agentic round trip demo",      hint: "Jump",    kind: "scroll",   target: "agentic",icon: Rocket,    keywords: "demo round trip atlas" },

  // Contact
  { id: "contact",       label: "Contact the operations desk",  kind: "navigate", href: "/contact",             icon: Mail,       keywords: "talk to us email support" },
  { id: "waitlist",      label: "Join agentic waitlist",        kind: "scroll",   target: "waitlist",           icon: Rocket,     keywords: "beta early access" },
];

const MAX_RESULTS = 10;

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [idx, setIdx] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  // Register the global shortcut.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const meta = e.metaKey || e.ctrlKey;
      if (meta && (e.key === "k" || e.key === "K")) {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    const onCustom = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("cmdk:open", onCustom);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("cmdk:open", onCustom);
    };
  }, [open]);

  // Lock body scroll + autofocus input on open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => inputRef.current?.focus());
    setQuery("");
    setIdx(0);
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matched = !q
      ? ACTIONS
      : ACTIONS.filter((a) =>
          (a.label + " " + (a.keywords ?? "")).toLowerCase().includes(q)
        );
    return matched.slice(0, MAX_RESULTS);
  }, [query]);

  // Clamp the highlighted index when results shrink.
  useEffect(() => {
    if (idx >= results.length) setIdx(Math.max(0, results.length - 1));
  }, [results.length, idx]);

  // Keep the highlighted item visible when navigating via keyboard.
  useEffect(() => {
    itemRefs.current[idx]?.scrollIntoView({ block: "nearest" });
  }, [idx]);

  const execute = (a: Action) => {
    setOpen(false);
    if (a.kind === "navigate" && a.href) {
      router.push(a.href);
    } else if (a.kind === "scroll" && a.target) {
      // Route to home first if we're elsewhere, then scroll.
      if (window.location.pathname !== "/") {
        router.push(`/#${a.target}`);
      } else {
        document
          .getElementById(a.target)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else if (a.kind === "external" && a.href) {
      window.open(a.href, "_blank", "noopener,noreferrer");
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIdx((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[idx]) {
      e.preventDefault();
      execute(results[idx]);
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label="Command palette"
      aria-modal="true"
      className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[14vh]"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close command palette"
        onClick={() => setOpen(false)}
        className="absolute inset-0 bg-[rgba(7,8,11,0.72)] backdrop-blur-sm"
      />

      {/* Panel */}
      <div className="relative w-full max-w-xl overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-strong)] bg-[var(--color-elevated)] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.6)]">
        {/* Search input */}
        <div className="flex items-center gap-3 border-b border-[var(--color-border-subtle)] px-4 py-3">
          <Search className="h-4 w-4 flex-none text-[var(--color-text-muted)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIdx(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Jump to a page, action, or section…"
            className="flex-1 bg-transparent text-[15px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none"
          />
          <kbd className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
            Esc
          </kbd>
        </div>

        {/* Results */}
        <ul
          ref={listRef}
          className="max-h-[50vh] overflow-y-auto overscroll-contain py-2"
        >
          {results.length === 0 ? (
            <li className="px-4 py-8 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
              No matches
            </li>
          ) : (
            results.map((a, i) => {
              const Icon = a.icon;
              const active = i === idx;
              return (
                <li key={a.id} ref={(el) => { itemRefs.current[i] = el; }}>
                  <button
                    type="button"
                    onClick={() => execute(a)}
                    onMouseEnter={() => setIdx(i)}
                    className={`flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                      active
                        ? "bg-[var(--color-accent)]/10 text-[var(--color-text-primary)]"
                        : "text-[var(--color-text-secondary)]"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 flex-none ${
                        active
                          ? "text-[var(--color-accent)]"
                          : "text-[var(--color-text-muted)]"
                      }`}
                    />
                    <span className="flex-1 text-[14px]">{a.label}</span>
                    {a.hint && (
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                        {a.hint}
                      </span>
                    )}
                    {active && (
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                    )}
                  </button>
                </li>
              );
            })
          )}
        </ul>

        {/* Footer hint */}
        <div className="flex items-center justify-between border-t border-[var(--color-border-subtle)] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
          <span>↑ ↓ navigate · ⏎ open</span>
          <span>⌘K anywhere</span>
        </div>
      </div>
    </div>
  );
}
