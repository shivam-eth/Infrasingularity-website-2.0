"use client";

import { useEffect, useState } from "react";

/**
 * ScrollChrome — two small fixed elements:
 *
 *   1. A 1px brass scroll-progress bar at the very top of viewport,
 *      scrubbed against document scroll. Editorial print cue.
 *
 *   2. A bottom-left section index — "03 / 08 · Agentic" — that
 *      updates as the user scrolls past each top-level section.
 *      Driven by IntersectionObserver on elements with [data-chapter].
 *
 * Zero layout impact. Hidden on very narrow viewports.
 */

type Chapter = { id: string; label: string };

// Home-page chapter ordering. Chapters are resolved at runtime by
// querying [data-chapter]; this constant only supplies labels.
const CHAPTER_LABELS: Record<string, string> = {
  hero: "Operations",
  proof: "Proof",
  "protocol-validators": "Principles",
  agentic: "Agentic",
  "infra-platform": "Platform",
  security: "Security",
  faq: "FAQ",
  contact: "Contact",
  "status-summary": "Live",
  "uptime-rings": "Uptime",
  "blocks-timeline": "Blocks",
  "latency-map": "Latency",
};

export function ScrollChrome() {
  const [progress, setProgress] = useState(0);
  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    // Scroll-progress scrub.
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, doc.scrollTop / max) : 0;
      setProgress(ratio);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Chapter tracking — any <section id=""> under <main> counts as
    // a chapter. Zero extra markup required on the pages themselves.
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("main section[id]")
    );
    setTotal(els.length);
    if (els.length === 0) {
      window.removeEventListener("scroll", onScroll);
      return;
    }

    const chapters: Chapter[] = els.map((el, i) => {
      const id = el.id || `ch-${i}`;
      const label =
        CHAPTER_LABELS[id] ??
        id.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      return { id, label };
    });

    // Single IO — the most-visible chapter wins.
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const id = visible.target.id;
        const idx = chapters.findIndex((c) => c.id === id);
        if (idx >= 0) setChapter({ ...chapters[idx], id: String(idx + 1) });
      },
      { threshold: [0.2, 0.4, 0.6] }
    );
    els.forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <>
      {/* Brass scroll-progress — 1px at top, z below navbar */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[1px] bg-transparent"
      >
        <div
          className="h-full origin-left bg-[var(--color-accent)]"
          style={{
            transform: `scaleX(${progress})`,
            transition: "transform 120ms linear",
          }}
        />
      </div>

      {/* Section index — bottom-left, desktop only */}
      {chapter && total > 0 && (
        <div
          aria-hidden
          className="pointer-events-none fixed bottom-5 left-6 z-40 hidden select-none font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-muted)] mix-blend-difference sm:block"
        >
          {String(chapter.id).padStart(2, "0")} / {String(total).padStart(2, "0")} ·{" "}
          <span className="text-[var(--color-text-secondary)]">
            {chapter.label}
          </span>
        </div>
      )}
    </>
  );
}
