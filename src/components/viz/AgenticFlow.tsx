"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/components/motion/gsap-register";
import { useReducedMotion } from "@/components/motion/useReducedMotion";

/**
 * Phases of one request/response round-trip. Each phase has:
 *  - a short label for the status pill
 *  - a log line appended to the terminal output
 *  - optional KPI metrics exposed in the footer
 */
type Phase = {
  id: string;
  pill: string;
  accent: "cyan" | "amber" | "violet" | "green";
  /** Plain-English, one-sentence narration — so non-technical viewers follow along. */
  narration: string;
  /** Short verb-first label for the user-flow ribbon. */
  userStep: string;
  log: React.ReactNode;
  latencyMs: number;
};

const REQUEST_BODY = `POST /v1/intents
{
  "agent":    "atlas_8f3c91a2",
  "action":   "swap",
  "from":     { "token": "USDC", "chain": "base", "amount": "50000" },
  "to":       { "token": "wETH", "chain": "base" },
  "max_slippage_bps": 30,
  "deadline": "2026-04-23T18:30:00Z"
}`;

const tokenClass = "text-[var(--color-text-muted)]";
const valClass = "text-[var(--color-accent)]";
const warmClass = "text-[var(--color-accent-agentic)]";

const PHASES: Phase[] = [
  {
    id: "received",
    pill: "Received",
    accent: "cyan",
    latencyMs: 12,
    userStep: "Agent asks",
    narration: "Atlas, an autonomous agent, asks to swap 50,000 USDC for wETH on Base.",
    log: (
      <>
        <span className={tokenClass}>▸</span>{" "}
        <span className="text-[var(--color-text-primary)]">intent.received</span>{" "}
        <span className={tokenClass}>agent=</span>
        <span className={valClass}>atlas_8f3c…</span>{" "}
        <span className={tokenClass}>action=</span>
        <span className={valClass}>swap</span>
      </>
    ),
  },
  {
    id: "priced",
    pill: "Pricing",
    accent: "amber",
    latencyMs: 84,
    userStep: "We price it",
    narration: "We resolve the best price, gas, and nonce — one round trip, no guessing.",
    log: (
      <>
        <span className={tokenClass}>▸</span>{" "}
        <span className="text-[var(--color-text-primary)]">quote.resolved</span>{" "}
        <span className={tokenClass}>gas=</span>
        <span className={valClass}>0.00021 ETH</span>{" "}
        <span className={tokenClass}>slippage=</span>
        <span className={valClass}>12 bps</span>{" "}
        <span className={tokenClass}>nonce=</span>
        <span className={valClass}>342</span>
      </>
    ),
  },
  {
    id: "signed",
    pill: "Signing",
    accent: "violet",
    latencyMs: 41,
    userStep: "We sign it",
    narration: "A scoped key signs the transaction — the agent never holds the private key.",
    log: (
      <>
        <span className={tokenClass}>▸</span>{" "}
        <span className="text-[var(--color-text-primary)]">tx.signed</span>{" "}
        <span className={tokenClass}>key=</span>
        <span className={valClass}>scoped(agent:swap)</span>{" "}
        <span className={tokenClass}>sig=</span>
        <span className={valClass}>0x4a91…ec03</span>
      </>
    ),
  },
  {
    id: "broadcast",
    pill: "Broadcast",
    accent: "amber",
    latencyMs: 220,
    userStep: "We broadcast",
    narration: "The signed transaction is broadcast to the network and tracked in the mempool.",
    log: (
      <>
        <span className={tokenClass}>▸</span>{" "}
        <span className="text-[var(--color-text-primary)]">tx.broadcast</span>{" "}
        <span className={tokenClass}>hash=</span>
        <span className={valClass}>0x88d2…9b4f</span>{" "}
        <span className={tokenClass}>mempool=</span>
        <span className={valClass}>base</span>
      </>
    ),
  },
  {
    id: "confirmed",
    pill: "Confirmed",
    accent: "green",
    latencyMs: 410,
    userStep: "Settled",
    narration: "Included on-chain in under half a second. Receipt streamed back to the agent.",
    log: (
      <>
        <span className={warmClass}>✓</span>{" "}
        <span className="text-[var(--color-text-primary)]">tx.confirmed</span>{" "}
        <span className={tokenClass}>block=</span>
        <span className={valClass}>8,741,229</span>{" "}
        <span className={tokenClass}>finality=</span>
        <span className={valClass}>0.4s</span>
      </>
    ),
  },
];

const accentVar = (a: Phase["accent"]) =>
  a === "cyan"
    ? "var(--color-accent)"
    : a === "green"
    ? "var(--color-accent)"
    : "var(--color-accent-agentic)";

export function AgenticFlow() {
  const rootRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  pausedRef.current = paused;
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (reduced) {
      setPhaseIdx(PHASES.length - 1);
      return;
    }

    const ctx = gsap.context(() => {
      const build = () => {
        tlRef.current?.kill();
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2 });
        tlRef.current = tl;
        // Reset to Phase 0 immediately, then hold for 0.55s so the user has a
        // beat to register the diagram frame before the first narration flips.
        tl.call(() => setPhaseIdx(0)).to({}, { duration: 0.55 });
        PHASES.forEach((_, i) => {
          if (i === 0) return; // already shown during the opening hold
          tl.to({}, { duration: 0.75 }).call(() => setPhaseIdx(i));
        });
        tl.to({}, { duration: 1.4 });
        if (pausedRef.current) tl.pause();
      };

      // Trigger start moved to "top 65%" — the demo is comfortably in view
      // before Phase 1 fires, so users can't scroll past the opening frame.
      ScrollTrigger.create({
        trigger: root,
        start: "top 65%",
        end: "bottom 10%",
        onEnter: build,
        onEnterBack: build,
        onLeave: () => tlRef.current?.pause(),
        onLeaveBack: () => tlRef.current?.pause(),
      });
    }, root);

    return () => {
      tlRef.current?.kill();
      tlRef.current = null;
      ctx.revert();
    };
  }, [reduced]);

  // Honor user's play/pause toggle on the live timeline.
  useEffect(() => {
    const tl = tlRef.current;
    if (!tl) return;
    if (paused) tl.pause();
    else tl.resume();
  }, [paused]);

  // Auto-scroll the log to the latest entry
  useEffect(() => {
    const el = logRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [phaseIdx]);

  const activePhase = PHASES[phaseIdx];
  const progressPct = ((phaseIdx + 1) / PHASES.length) * 100;

  return (
    <div
      ref={rootRef}
      role="region"
      aria-label="Agentic RPC simulated request playback"
      className="relative w-full overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-strong)] bg-[var(--color-card)] shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)]"
    >
      {/* Window chrome */}
      <div className="flex items-center gap-3 border-b border-[var(--color-border-subtle)] bg-[var(--color-elevated)]/80 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/70" />
        </div>
        <div className="flex-1 text-center font-mono text-[11px] text-[var(--color-text-muted)]">
          agentic-rpc · simulated request playback
        </div>
        <div
          className="flex items-center gap-2 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors"
          style={{
            borderColor: `color-mix(in oklab, ${accentVar(activePhase.accent)} 50%, transparent)`,
            color: accentVar(activePhase.accent),
            background: `color-mix(in oklab, ${accentVar(activePhase.accent)} 10%, transparent)`,
          }}
        >
          <span className="relative flex h-1.5 w-1.5">
            <span
              className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
              style={{ background: accentVar(activePhase.accent) }}
            />
            <span
              className="relative inline-flex h-1.5 w-1.5 rounded-full"
              style={{ background: accentVar(activePhase.accent) }}
            />
          </span>
          {activePhase.pill}
        </div>
        {!reduced && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume playback" : "Pause playback"}
            aria-pressed={paused}
            className="flex h-6 w-6 items-center justify-center rounded-full border border-[var(--color-border-subtle)] text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)]"
          >
            {paused ? (
              <svg width="9" height="10" viewBox="0 0 9 10" aria-hidden="true">
                <path d="M1 1v8l7-4z" fill="currentColor" />
              </svg>
            ) : (
              <svg width="8" height="10" viewBox="0 0 8 10" aria-hidden="true">
                <rect x="0.5" y="1" width="2" height="8" fill="currentColor" />
                <rect x="5.5" y="1" width="2" height="8" fill="currentColor" />
              </svg>
            )}
          </button>
        )}
      </div>

      {/* System diagram — four actors with live data-flow arrows */}
      <div className="border-b border-[var(--color-border-subtle)] bg-[var(--color-canvas)]/70 px-4 py-5">
        {(() => {
          // Which actor is "working" at each phase, and which arrow is live.
          // Actors:   0=App  1=Agent  2=Agentic RPC  3=Chain
          // Arrows:   0=App→Agent  1=Agent→RPC  2=RPC→Chain  3=Chain→App (receipt)
          const ACTOR_BY_PHASE = [1, 2, 2, 3, 3];
          const ARROW_BY_PHASE = [0, 1, 1, 2, 3];
          const activeActor = ACTOR_BY_PHASE[phaseIdx];
          const activeArrow = ARROW_BY_PHASE[phaseIdx];

          const ARROW_LABELS = [
            "goal",
            "intent",
            "signed tx",
            "receipt",
          ];

          const ACTORS = [
            { label: "App", sub: "user / dapp" },
            { label: "Agent", sub: "autonomous" },
            { label: "Agentic RPC", sub: "our layer", highlight: true },
            { label: "Base", sub: "L2 chain" },
          ];

          return (
            <>
              {/* Actors row with arrows between */}
              <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
              <div className="grid min-w-[520px] grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-center gap-2">
                {ACTORS.map((a, i) => (
                  <div key={a.label} className="contents">
                    <div
                      className={`flex flex-col items-center justify-center rounded-lg border px-2 py-2.5 text-center transition-all duration-500 ${
                        activeActor === i
                          ? "border-[var(--color-accent-agentic)]/60 bg-[var(--color-accent-agentic)]/[0.08] shadow-[0_0_30px_-10px_rgba(158,179,191,0.55)]"
                          : a.highlight
                          ? "border-[var(--color-accent)]/30 bg-[var(--color-accent)]/[0.04]"
                          : "border-[var(--color-border-subtle)] bg-[var(--color-card)]/60"
                      }`}
                    >
                      <div
                        className={`font-display text-[12px] font-medium tracking-tight transition-colors ${
                          activeActor === i
                            ? "text-[var(--color-text-primary)]"
                            : "text-[var(--color-text-primary)]/90"
                        }`}
                      >
                        {a.label}
                      </div>
                      <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                        {a.sub}
                      </div>
                    </div>
                    {i < ACTORS.length - 1 && (
                      <div className="flex flex-col items-center">
                        <span
                          className={`font-mono text-[9px] uppercase tracking-[0.14em] transition-colors ${
                            activeArrow === i
                              ? "text-[var(--color-accent-agentic)]"
                              : "text-[var(--color-text-muted)]/70"
                          }`}
                        >
                          {ARROW_LABELS[i]}
                        </span>
                        <div className="relative mt-0.5 h-px w-8 overflow-hidden md:w-12">
                          <div className="absolute inset-0 bg-[var(--color-border-subtle)]" />
                          <div
                            className={`absolute inset-y-0 left-0 transition-[width,background] duration-500 ${
                              activeArrow === i ? "w-full" : activeArrow > i ? "w-full" : "w-0"
                            }`}
                            style={{
                              background:
                                activeArrow >= i
                                  ? "linear-gradient(90deg, var(--color-accent), var(--color-accent-agentic))"
                                  : "transparent",
                            }}
                          />
                        </div>
                        <span
                          className={`text-[10px] leading-none transition-colors ${
                            activeArrow === i
                              ? "text-[var(--color-accent-agentic)]"
                              : activeArrow > i
                              ? "text-[var(--color-accent)]/70"
                              : "text-[var(--color-text-muted)]/50"
                          }`}
                        >
                          ▸
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              </div>

              {/* Receipt return arrow — visual loop closing Chain → App */}
              <div className="mt-2 flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
                <span
                  className={`transition-colors ${
                    activeArrow === 3 ? "text-[var(--color-accent-agentic)]" : ""
                  }`}
                >
                  ◂ receipt returns to app
                </span>
                <div className="relative h-px flex-1 overflow-hidden">
                  <div className="absolute inset-0 border-t border-dashed border-[var(--color-border-subtle)]" />
                  <div
                    className={`absolute inset-y-0 right-0 transition-[width] duration-700 ${
                      activeArrow === 3 ? "w-full" : "w-0"
                    }`}
                    style={{
                      background:
                        "linear-gradient(270deg, var(--color-accent-agentic), transparent)",
                    }}
                  />
                </div>
              </div>

              {/* One-sentence narration */}
              <div
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className="mt-4 min-h-[20px] font-display text-[13px] leading-snug text-[var(--color-text-secondary)]"
              >
                <span
                  key={`narr-${phaseIdx}`}
                  className="inline-block animate-[fadeSlide_0.35s_ease-out]"
                >
                  {activePhase.narration}
                </span>
              </div>
            </>
          );
        })()}
      </div>

      {/* Stage progress segmented bar */}
      <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <div className="grid min-w-[520px] grid-cols-5 gap-px bg-[var(--color-border-subtle)]">
        {PHASES.map((p, i) => {
          const done = i < phaseIdx;
          const active = i === phaseIdx;
          return (
            <div
              key={p.id}
              className="relative bg-[var(--color-canvas)] px-3 py-1.5"
            >
              <div className="flex items-baseline justify-between">
                <span
                  className={`font-mono text-[9px] uppercase tracking-[0.18em] ${
                    active
                      ? "text-[var(--color-text-primary)]"
                      : done
                      ? "text-[var(--color-text-secondary)]"
                      : "text-[var(--color-text-muted)]"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")} {p.pill}
                </span>
                <span
                  className={`font-mono text-[9px] tabular-nums ${
                    active || done
                      ? "text-[var(--color-text-secondary)]"
                      : "text-[var(--color-text-muted)]/60"
                  }`}
                >
                  {p.latencyMs}ms
                </span>
              </div>
              <div className="mt-1 h-[2px] w-full overflow-hidden rounded-full bg-[var(--color-border-subtle)]">
                <div
                  className="h-full transition-[width] duration-500 ease-out"
                  style={{
                    width: done ? "100%" : active ? "100%" : "0%",
                    background:
                      done || active
                        ? accentVar(p.accent)
                        : "transparent",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
      </div>

      {/* Body: request pane + log pane */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Request body */}
        <div className="border-b border-[var(--color-border-subtle)] p-4 md:border-b-0 md:border-r">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
            <span>Request</span>
            <span>application/json</span>
          </div>
          <pre className="overflow-x-auto font-mono text-[11.5px] leading-relaxed text-[var(--color-text-secondary)]">
{REQUEST_BODY}
          </pre>
        </div>

        {/* Log pane */}
        <div className="p-4">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
            <span>Runtime log</span>
            <span className="tabular-nums">
              {PHASES.slice(0, phaseIdx + 1).reduce((a, p) => a + p.latencyMs, 0)}ms
              {" "}total
            </span>
          </div>
          <div
            ref={logRef}
            className="max-h-[200px] space-y-1.5 overflow-y-auto font-mono text-[11.5px] leading-relaxed"
          >
            {PHASES.slice(0, phaseIdx + 1).map((p, i) => (
              <div
                key={`${phaseIdx}-${p.id}`}
                className="animate-[fadeSlide_0.35s_ease-out]"
                style={{
                  opacity: i === phaseIdx ? 1 : 0.65,
                }}
              >
                <span className="mr-2 tabular-nums text-[var(--color-text-muted)]/60">
                  {String(i * 12 + 8).padStart(3, "0")}
                </span>
                {p.log}
              </div>
            ))}
            {phaseIdx < PHASES.length - 1 && (
              <div className="font-mono text-[11.5px] text-[var(--color-text-muted)]/60">
                <span className="mr-2 tabular-nums opacity-60">
                  {String((phaseIdx + 1) * 12 + 8).padStart(3, "0")}
                </span>
                <span className="inline-block h-3 w-2 align-middle bg-[var(--color-text-muted)]/70 [animation:blink_1.1s_steps(2)_infinite]" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer KPIs */}
      <div className="grid grid-cols-3 border-t border-[var(--color-border-subtle)] bg-[var(--color-elevated)]/50 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
        <div>
          <span className="text-[var(--color-text-muted)]">Progress </span>
          <span className="text-[var(--color-text-primary)] tabular-nums">
            {phaseIdx + 1}/{PHASES.length}
          </span>
        </div>
        <div className="text-center">
          <span>Network </span>
          <span className="text-[var(--color-text-primary)]">base-mainnet</span>
        </div>
        <div className="text-right">
          <div className="inline-block h-1 w-32 overflow-hidden rounded-full bg-[var(--color-border-subtle)] align-middle">
            <div
              className="h-full transition-all duration-700 ease-out"
              style={{
                width: `${progressPct}%`,
                background:
                  "linear-gradient(90deg, var(--color-accent), var(--color-accent-agentic))",
              }}
            />
          </div>
        </div>
      </div>

      {/* Animation keyframes (scoped via style tag) */}
      <style>{`
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes blink {
          50% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
