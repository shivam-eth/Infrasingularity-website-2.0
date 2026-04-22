"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/components/motion/gsap-register";
import { useReducedMotion } from "@/components/motion/useReducedMotion";

const validators = [
  { name: "canton-val-01", region: "us-east", health: 99.99, tone: "trust" },
  { name: "symbiotic-val-02", region: "eu-west", health: 99.97, tone: "trust" },
  { name: "eigen-val-07", region: "ap-south", health: 99.96, tone: "trust" },
  { name: "aztec-val-03", region: "us-west", health: 99.99, tone: "trust" },
];

export function ValidatorDashboardMock() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      if (reduced) return;

      gsap.from(root.querySelectorAll("[data-dash-row]"), {
        opacity: 0,
        x: 18,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: root, start: "top 80%", once: true },
      });

      // Bar graph — scroll-scrubbed so the chart "builds" as the user reads
      // the capability list. Each bar's fill is tied to scroll progress.
      const bars = root.querySelectorAll<HTMLElement>("[data-bar]");
      bars.forEach((bar, i) => {
        const progressStart = (i / bars.length) * 0.7; // last bars finish last
        gsap.fromTo(
          bar,
          { scaleY: 0, transformOrigin: "bottom" },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top 85%",
              end: "center 45%",
              scrub: 0.4,
              // Offset each bar's progress window so they fill sequentially.
              onUpdate: (self) => {
                const p = Math.max(0, Math.min(1, (self.progress - progressStart) / 0.3));
                bar.style.transform = `scaleY(${p})`;
              },
            },
          }
        );
      });

      // Pulsing dots (looping)
      const dots = root.querySelectorAll<HTMLElement>("[data-pulse]");
      dots.forEach((dot, i) => {
        gsap.to(dot, {
          opacity: 0.35,
          scale: 0.85,
          duration: 1.2,
          delay: i * 0.2,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reduced]);

  // Deterministic seeded variation (no Math.random — would cause hydration mismatch).
  // Rounded to 2 decimals to avoid server/client float-precision differences.
  const bars = Array.from({ length: 24 }, (_, i) => {
    const a = Math.sin(i * 0.7) * 18;
    const b = Math.cos(i * 1.3 + 0.4) * 12;
    const c = Math.sin(i * 0.31 + 1.1) * 8;
    return Math.round(Math.max(18, 58 + a + b + c) * 100) / 100;
  });

  return (
    <div
      ref={rootRef}
      className="relative rounded-[var(--radius-card)] border border-[var(--color-border-strong)] bg-gradient-to-b from-[var(--color-elevated)] to-[var(--color-card)] p-6 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]"
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-4">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
            Validator Control
          </div>
          <div className="mt-1 font-display text-sm tracking-tight">Mainnet · Last 24h</div>
        </div>
        <div className="flex items-center gap-2">
          <span
            data-pulse
            className="h-2 w-2 rounded-full bg-[var(--color-accent-trust)] shadow-[0_0_12px_rgba(143,194,177,0.6)]"
          />
          <span className="text-xs text-[var(--color-text-secondary)]">Live</span>
        </div>
      </div>

      <div className="h-px hairline" />

      {/* Bar chart */}
      <div className="mt-5 flex h-24 items-end gap-1">
        {bars.map((h, i) => (
          <div
            key={i}
            data-bar
            className="flex-1 rounded-sm"
            style={{
              height: `${h}%`,
              background:
                i > 16
                  ? "linear-gradient(180deg, rgba(143,181,198,0.9), rgba(143,181,198,0.4))"
                  : "linear-gradient(180deg, rgba(143,181,198,0.35), rgba(143,181,198,0.15))",
            }}
          />
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[10px] text-[var(--color-text-muted)] font-mono">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>now</span>
      </div>

      {/* Validators list */}
      <div className="mt-6 space-y-2">
        {validators.map((v) => (
          <div
            key={v.name}
            data-dash-row
            className="flex items-center justify-between rounded-lg border border-[var(--color-border-subtle)] bg-black/20 px-3 py-2"
          >
            <div className="flex items-center gap-2.5">
              <span
                data-pulse
                className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-trust)]"
              />
              <span className="font-mono text-xs text-[var(--color-text-primary)]">
                {v.name}
              </span>
              <span className="font-mono text-[10px] text-[var(--color-text-muted)]">
                {v.region}
              </span>
            </div>
            <span className="font-mono text-xs tabular-nums text-[var(--color-text-secondary)]">
              {v.health}%
            </span>
          </div>
        ))}
      </div>

      {/* Slashing shield status */}
      <div className="mt-4 flex items-center justify-between rounded-lg border border-[var(--color-accent-trust)]/20 bg-[var(--color-accent-trust)]/[0.04] px-3 py-2.5">
        <div className="flex items-center gap-2.5">
          <div className="relative h-4 w-4">
            <div className="absolute inset-0 rounded-full bg-[var(--color-accent-trust)]/20" />
            <svg viewBox="0 0 16 16" className="relative h-4 w-4 text-[var(--color-accent-trust)]">
              <path
                fill="currentColor"
                d="M8 1 2 3v5c0 3.5 2.5 6.5 6 7 3.5-.5 6-3.5 6-7V3L8 1Zm-.5 9.5L4.5 7.5l1-1L7.5 8.5l4-4 1 1-5 5Z"
              />
            </svg>
          </div>
          <span className="text-xs text-[var(--color-text-primary)]">
            Slashing protection active
          </span>
        </div>
        <span className="font-mono text-[10px] text-[var(--color-accent-trust)]">
          0 incidents
        </span>
      </div>
    </div>
  );
}
