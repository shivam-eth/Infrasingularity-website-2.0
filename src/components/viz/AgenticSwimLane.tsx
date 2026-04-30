"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause, ChevronLeft, ChevronRight } from "lucide-react";

type ActorKey = "agent" | "rpc" | "pay" | "chain";

const ACTORS: { k: ActorKey; label: string; sub: string }[] = [
  { k: "agent", label: "Agent",       sub: "agent-0x42aa" },
  { k: "rpc",   label: "Agentic RPC", sub: "infra.agent.execute" },
  { k: "pay",   label: "Payments",    sub: "pay-per-request" },
  { k: "chain", label: "Chain",       sub: "Ethereum mainnet" },
];

// Lane x-centers in the 800-wide viewBox
const LANE_X: Record<ActorKey, number> = {
  agent: 110,
  rpc:   330,
  pay:   530,
  chain: 710,
};

type Step = {
  k: string;
  title: string;
  caption: string;
  from: ActorKey;
  to: ActorKey;
  msg: string;
  rpcState: string;
  chainState: string;
  code: string;
};

const STEPS: Step[] = [
  {
    k: "intent",
    title: "Agent forms intent",
    caption: "The agent decides what it wants to do. No infrastructure concerns yet.",
    from: "agent",
    to: "rpc",
    msg: "intent: swap 2 ETH → USDC",
    rpcState: "receiving",
    chainState: "idle",
    code: `// agent-side
const intent = {
  actor: "agent-0x42aa...",
  action: "swap",
  amountIn:  "2 ETH",
  amountOut: "USDC",
  slippage:  0.5
};

await infra.agent.execute(intent);`,
  },
  {
    k: "rpc",
    title: "Agentic RPC resolves",
    caption: "One endpoint abstracts gas, route, nonce, and retry. The agent never sees them.",
    from: "rpc",
    to: "rpc",
    msg: "resolving route · gas · nonce",
    rpcState: "routing",
    chainState: "idle",
    code: `// infra.agent.execute (server-side)
→ resolve route    uniswap-v3
→ estimate gas     ~87k
→ next nonce       0x1a7
→ price            3,060 USDC/ETH
→ retry policy     3×, backoff`,
  },
  {
    k: "pay",
    title: "Request metered",
    caption: "Each agent call is metered and billed in stablecoin. No seats, no overage surprises.",
    from: "rpc",
    to: "pay",
    msg: "meter: 0.0001 USDC",
    rpcState: "metering",
    chainState: "idle",
    code: `// payments
payments.charge({
  agent:  "agent-0x42aa...",
  amount: "0.0001 USDC",
  ref:    "sess_9f2",
  policy: "per-request"
});
// → balance: 8.4312 USDC`,
  },
  {
    k: "sign",
    title: "Agent signs",
    caption: "Keys never leave the agent. Infra prepares the tx, the agent signs — non-custodial end to end.",
    from: "rpc",
    to: "agent",
    msg: "prepared tx · needs signature",
    rpcState: "awaiting signature",
    chainState: "idle",
    code: `// back to agent
const signed = await agent.sign({
  tx: routed,
  session: "sess_9f2"
});
// → signature 0x8a…c1`,
  },
  {
    k: "exec",
    title: "Lands on-chain",
    caption: "Signed tx is submitted, confirmed, and auditable. The agent gets a receipt, not a stack trace.",
    from: "rpc",
    to: "chain",
    msg: "submit signed tx",
    rpcState: "submitted",
    chainState: "confirmed",
    code: `// chain
tx:    0xa4e1…7c82
block: 19,482,711
gas:   82,431
time:  12.1s
status: ✓ confirmed`,
  },
];

const LATENCIES  = ["4ms",   "38ms",  "11ms",  "6ms",   "12.1s"];
const STATUSES   = ["queued","routing","metered","signed","confirmed"];

export function AgenticSwimLane() {
  const [active,  setActive]  = useState(0);
  const [playing, setPlaying] = useState(true);
  const [played,  setPlayed]  = useState<Set<number>>(new Set([0]));
  const [visible, setVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    const id = setInterval(() => {
      setActive((a) => {
        const next = (a + 1) % STEPS.length;
        setPlayed((prev) => new Set([...prev, next]));
        return next;
      });
    }, 2600);
    return () => clearInterval(id);
  }, [playing, visible]);

  const go = (i: number) => {
    setActive(i);
    setPlayed((prev) => new Set([...prev, i]));
  };

  const step = STEPS[active];

  return (
    <div ref={containerRef} className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-card)]">

      {/* ── Header ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] bg-[var(--color-card)] px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex items-center gap-3">
          <span className="live-dot" aria-hidden />
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--color-text-secondary)]">
            Live walkthrough · agentic request lifecycle
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] text-[var(--color-text-secondary)] mr-1">
            {String(active + 1).padStart(2, "0")}/{String(STEPS.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="flex h-7 items-center gap-1.5 rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-elevated)] px-3 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-bright)] hover:text-[var(--color-text-primary)]"
            aria-label={playing ? "Pause demo" : "Play demo"}
          >
            {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            {playing ? "Pause" : "Play"}
          </button>
          <button
            type="button"
            onClick={() => { go(Math.max(0, active - 1)); setPlaying(false); }}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-bright)] hover:text-[var(--color-text-primary)]"
            aria-label="Previous step"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => { go((active + 1) % STEPS.length); setPlaying(false); }}
            className="flex h-7 items-center gap-1 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-elevated)] px-3 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-border-bright)]"
            aria-label="Next step"
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* ── Progress rail ── */}
      <div className="overflow-x-auto">
      <div
        className="grid border-b border-[var(--color-border-subtle)]"
        style={{ gridTemplateColumns: `repeat(${STEPS.length}, minmax(100px, 1fr))` }}
      >
        {STEPS.map((s, i) => {
          const isActive = i === active;
          const isDone   = played.has(i) && i < active;
          return (
            <button
              key={s.k}
              type="button"
              onClick={() => { go(i); setPlaying(false); }}
              className="relative overflow-hidden border-r border-[var(--color-border-subtle)] last:border-r-0 px-[18px] py-[14px] text-left transition-colors"
              style={{ background: isActive ? "rgba(255,255,255,0.04)" : "transparent" }}
            >
              {/* top progress bar */}
              <div
                className="absolute inset-x-0 top-0 h-px bg-[var(--color-text-primary)] transition-[width] duration-500"
                style={{ width: isActive || isDone ? "100%" : "0%" }}
              />
              <div className="mb-1 flex items-center gap-2.5">
                {/* step chip */}
                <div
                  className="flex h-[18px] w-[18px] flex-none items-center justify-center rounded-full"
                  style={{
                    border: `1px solid ${isActive || isDone ? "#fff" : "rgba(255,255,255,0.12)"}`,
                    background: isDone ? "#fff" : "transparent",
                    fontFamily: "var(--font-mono)",
                    fontSize: 9,
                    color: isDone ? "#000" : isActive ? "#fff" : "#52525B",
                  }}
                >
                  {isDone ? (
                    <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden>
                      <path d="M2 5l2 2 4-5" stroke="#000" strokeWidth="1.6" fill="none" strokeLinecap="round" />
                    </svg>
                  ) : (
                    i + 1
                  )}
                </div>
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.06em]"
                  style={{ color: isActive ? "var(--color-text-primary)" : "var(--color-text-muted)" }}
                >
                  {s.k}
                </span>
              </div>
              <div
                className="truncate text-[13px] font-medium"
                style={{ color: isActive ? "var(--color-text-primary)" : "var(--color-text-secondary)" }}
              >
                {s.title}
              </div>
            </button>
          );
        })}
      </div>
      </div>

      {/* ── Main: diagram + inspector ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.55fr_1fr]">
        <SequenceDiagram step={step} active={active} />
        <Inspector step={step} active={active} />
      </div>
    </div>
  );
}

// ─── Sequence diagram ─────────────────────────────────────────────────────────
function SequenceDiagram({ step, active }: { step: Step; active: number }) {
  const fromX   = LANE_X[step.from];
  const toX     = LANE_X[step.to];
  const selfMsg = step.from === step.to;
  const msgY    = 200;

  return (
    <div
      className="relative border-r border-[var(--color-border-subtle)]"
      style={{
        background: "var(--color-canvas)",
        minHeight: 420,
        padding: "28px 0 0",
      }}
    >
      {/* dotted bg overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      <svg
        viewBox="0 0 800 420"
        preserveAspectRatio="xMidYMid meet"
        style={{ position: "relative", width: "100%", height: "auto", display: "block" }}
        aria-hidden
      >
        <defs>
          <marker id="agentic-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#fff" />
          </marker>
          <marker id="agentic-arrow-dim" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="rgba(255,255,255,0.25)" />
          </marker>
        </defs>

        {/* Lane headers */}
        {ACTORS.map((a) => {
          const isActive   = a.k === step.from || a.k === step.to;
          const x          = LANE_X[a.k];
          let statusLine: string;
          let statusColor: string;
          if (a.k === "rpc")   { statusLine = step.rpcState;   statusColor = "var(--color-text-muted)"; }
          else if (a.k === "chain") { statusLine = step.chainState; statusColor = step.chainState === "confirmed" ? "#86EFAC" : "var(--color-text-muted)"; }
          else if (a.k === "agent") { statusLine = "active";    statusColor = "#86EFAC"; }
          else                 { statusLine = step.k === "pay" ? "charging" : "ready"; statusColor = "var(--color-text-muted)"; }

          return (
            <g key={a.k}>
              <rect
                x={x - 78} y={20}
                width={156} height={70}
                rx={8}
                fill="#111111"
                stroke={isActive ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.12)"}
                strokeWidth={1}
              />
              <text x={x} y={42} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#71717A" letterSpacing="1.4">
                {a.label.toUpperCase()}
              </text>
              <text x={x} y={62} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#FAFAFA" fontWeight="500">
                {a.sub}
              </text>
              <g>
                <circle cx={x - 40} cy={78} r={2.5} fill={statusColor as string} />
                <text x={x - 32} y={81} fontFamily="JetBrains Mono, monospace" fontSize="9" fill={statusColor as string} letterSpacing="0.4">
                  {statusLine!}
                </text>
              </g>
              {/* lane dashed line */}
              <line x1={x} y1={100} x2={x} y2={400} stroke="rgba(255,255,255,0.12)" strokeWidth={1} strokeDasharray="2 5" />
            </g>
          );
        })}

        {/* Ghost trail — past messages */}
        {STEPS.slice(0, active).map((s, i) => {
          const y  = 125 + i * 28;
          const fx = LANE_X[s.from];
          const tx = LANE_X[s.to];
          if (s.from === s.to) {
            return (
              <path
                key={i}
                d={`M${fx} ${y} q 28 0 28 10 q 0 10 -28 10`}
                stroke="rgba(255,255,255,0.18)"
                strokeWidth={1}
                fill="none"
              />
            );
          }
          return (
            <line
              key={i}
              x1={fx} y1={y} x2={tx} y2={y}
              stroke="rgba(255,255,255,0.18)"
              strokeWidth={1}
              markerEnd="url(#agentic-arrow-dim)"
            />
          );
        })}

        {/* Active message */}
        {selfMsg ? (
          <g>
            <path
              d={`M${fromX} ${msgY} c 55 0 55 50 0 50`}
              stroke="#fff" strokeWidth={1.5} fill="none"
              markerEnd="url(#agentic-arrow)"
              style={{ filter: "drop-shadow(0 0 6px rgba(255,255,255,0.25))" }}
            />
            <text
              x={fromX + 58} y={msgY + 28}
              fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#fff" fontWeight="500"
            >
              {step.msg}
            </text>
          </g>
        ) : (
          <g>
            <line
              x1={fromX} y1={msgY} x2={toX} y2={msgY}
              stroke="#fff" strokeWidth={1.5}
              markerEnd="url(#agentic-arrow)"
              style={{ filter: "drop-shadow(0 0 8px rgba(255,255,255,0.3))" }}
            />
            {/* message label centered above arrow */}
            <text
              x={(fromX + toX) / 2} y={msgY - 14}
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#fff" fontWeight="500"
            >
              {step.msg}
            </text>
            {/* direction hint below arrow */}
            <text
              x={(fromX + toX) / 2} y={msgY + 18}
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#71717A" letterSpacing="0.6"
            >
              {step.from.toUpperCase()} → {step.to.toUpperCase()}
            </text>
            {/* animated packet dot */}
            <circle r="5" fill="#fff" style={{ filter: "drop-shadow(0 0 6px #fff)" }}>
              <animateMotion
                key={`${step.k}-${active}`}
                dur="1.6s"
                repeatCount="indefinite"
                keyTimes="0;1"
                keySplines="0.5 0 0.5 1"
                calcMode="spline"
              >
                <mpath href={`#pkt-path-${active}`} />
              </animateMotion>
            </circle>
            <path id={`pkt-path-${active}`} d={`M${fromX} ${msgY} L${toX} ${msgY}`} fill="none" stroke="none" />
          </g>
        )}

        {/* Step caption box */}
        <g>
          <rect x={40} y={350} width={720} height={48} rx={8} fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.08)" />
          <text x={60} y={372} fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#71717A" letterSpacing="1.2">
            {`STEP ${String(active + 1).padStart(2, "0")} · ${step.title.toUpperCase()}`}
          </text>
          <text x={60} y={388} fontFamily="JetBrains Mono, monospace" fontSize="12" fill="#A1A1AA">
            {step.caption}
          </text>
        </g>
      </svg>
    </div>
  );
}

// ─── Inspector ────────────────────────────────────────────────────────────────
function Inspector({ step, active }: { step: Step; active: number }) {
  const meta = [
    { k: "session", v: "sess_9f2" },
    { k: "chain",   v: "ethereum" },
    { k: "latency", v: LATENCIES[active] },
    { k: "status",  v: STATUSES[active] },
  ];

  return (
    <div
      className="grid"
      style={{
        background: "var(--color-canvas)",
        gridTemplateRows: "auto 1fr auto",
      }}
    >
      {/* tab bar */}
      <div className="flex items-center gap-0 border-b border-[var(--color-border-subtle)] px-5">
        <div
          className="mr-5 border-b border-[var(--color-text-primary)] py-3 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--color-text-primary)]"
        >
          agent.ts
        </div>
        <div className="py-3 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--color-text-muted)]">
          inspector
        </div>
        <div className="ml-auto font-mono text-[10px] text-[var(--color-text-muted)]">
          {step.k}
        </div>
      </div>

      {/* code */}
      <div className="overflow-auto p-[18px_22px]" style={{ maxHeight: 320 }}>
        <pre
          className="m-0 font-mono text-[12.5px] leading-[1.65] text-[var(--color-text-secondary)] whitespace-pre-wrap"
        >
          <code>{step.code}</code>
        </pre>
      </div>

      {/* meta strip */}
      <div
        className="grid gap-x-4 gap-y-2 border-t border-[var(--color-border-subtle)] p-[12px_22px]"
        style={{ gridTemplateColumns: "repeat(2, 1fr)" }}
      >
        {meta.map((m) => (
          <div key={m.k} className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--color-text-muted)]">
              {m.k}
            </span>
            <span className="font-mono text-[11px] text-[var(--color-text-primary)]">
              {m.v}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
