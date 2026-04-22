"use client";

import { useState } from "react";
import { AlertTriangle, ShieldCheck } from "lucide-react";

type Condition = {
  id: string;
  code: string;
  label: string;
  definition: string;
  mitigation: string;
};

const CONDITIONS: Condition[] = [
  {
    id: "double-sign",
    code: "DBL",
    label: "Double-sign",
    definition:
      "A validator signs two conflicting blocks or attestations for the same slot — the canonical fault that burns stake.",
    mitigation:
      "Remote-signer with anti-double-sign database; slash-protection journal replicated across regions; key never loaded on more than one live signer.",
  },
  {
    id: "surround",
    code: "SUR",
    label: "Surround vote",
    definition:
      "An attestation's source/target pair surrounds or is surrounded by a prior vote from the same key — slashable on most PoS networks.",
    mitigation:
      "Strict monotonic attestation journal; every vote cross-checked against the full local history before signing.",
  },
  {
    id: "downtime",
    code: "DT",
    label: "Downtime",
    definition:
      "Extended periods of missed blocks or attestations can trigger slashing penalties or jail conditions on some networks.",
    mitigation:
      "Hot/warm/cold signer topology across three geographies; automated failover under 30s; paged on-call engineers 24/7.",
  },
  {
    id: "key-compromise",
    code: "KEY",
    label: "Key compromise",
    definition:
      "An operator's signing key is exfiltrated or misused — catastrophic for delegator stake.",
    mitigation:
      "FIPS 140-2 L3 HSMs with scoped signing policies; keys never leave the hardware; sign operations are rate-capped and audit-logged.",
  },
  {
    id: "governance",
    code: "GOV",
    label: "Governance fault",
    definition:
      "Voting off-spec or missing critical governance votes can slash delegator trust (and in some networks, stake).",
    mitigation:
      "Votes submitted to the delegator community's declared spec; never to our own book. Abstentions are documented.",
  },
  {
    id: "upgrade",
    code: "UPG",
    label: "Upgrade lag",
    definition:
      "Falling behind on a protocol upgrade can produce invalid attestations or outright jail on some chains.",
    mitigation:
      "Protocol engineers embedded in every network's release cycle; staged upgrades behind canary signers before production.",
  },
  {
    id: "equivocation",
    code: "EQV",
    label: "Equivocation",
    definition:
      "Publishing conflicting messages at the consensus layer (proposals, attestations, finality votes).",
    mitigation:
      "Single-signer election per key per slot enforced at the remote signer; no dual-active signing topology.",
  },
];

export function SlashingRail() {
  const [activeId, setActiveId] = useState<string>(CONDITIONS[0].id);
  const active = CONDITIONS.find((c) => c.id === activeId) ?? CONDITIONS[0];

  return (
    <div className="rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-card)]/70 backdrop-blur-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[var(--color-border-subtle)] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--color-text-muted)]">
        <span>Slashing conditions · known faults</span>
        <span>
          {CONDITIONS.length} tracked · 0 triggered in operating history
        </span>
      </div>

      {/* Rail */}
      <div
        role="tablist"
        aria-label="Slashing conditions"
        className="grid grid-cols-2 gap-px bg-[var(--color-border-subtle)] sm:grid-cols-4 md:grid-cols-7"
      >
        {CONDITIONS.map((c) => {
          const on = c.id === activeId;
          return (
            <button
              key={c.id}
              role="tab"
              aria-selected={on}
              aria-controls={`cond-${c.id}`}
              onMouseEnter={() => setActiveId(c.id)}
              onFocus={() => setActiveId(c.id)}
              onClick={() => setActiveId(c.id)}
              className={`group relative flex flex-col items-center gap-1 bg-[var(--color-card)] px-2 py-4 text-center transition-colors ${
                on
                  ? "bg-[var(--color-elevated)]"
                  : "hover:bg-[var(--color-elevated)]/60"
              }`}
            >
              <div
                className={`flex h-6 w-6 items-center justify-center rounded-full border font-mono text-[9px] uppercase tracking-[0.08em] transition-colors ${
                  on
                    ? "border-[var(--color-accent)] bg-[var(--color-accent)]/15 text-[var(--color-accent)]"
                    : "border-[var(--color-border-subtle)] text-[var(--color-text-muted)] group-hover:border-[var(--color-border-strong)]"
                }`}
              >
                {c.code}
              </div>
              <span
                className={`text-[11px] leading-tight transition-colors ${
                  on
                    ? "text-[var(--color-text-primary)]"
                    : "text-[var(--color-text-secondary)]"
                }`}
              >
                {c.label}
              </span>
              {/* active underline */}
              <span
                aria-hidden
                className={`absolute inset-x-3 bottom-0 h-px transition-opacity ${
                  on ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  background:
                    "linear-gradient(90deg, transparent, var(--color-accent), transparent)",
                }}
              />
            </button>
          );
        })}
      </div>

      {/* Definition ↔ Mitigation */}
      <div
        id={`cond-${active.id}`}
        role="tabpanel"
        aria-live="polite"
        className="grid grid-cols-1 gap-px bg-[var(--color-border-subtle)] md:grid-cols-[1fr_auto_1fr]"
      >
        <div className="bg-[var(--color-card)] p-6">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
            <AlertTriangle className="h-3.5 w-3.5 text-[var(--color-accent-agentic)]" />
            Fault · {active.label}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
            {active.definition}
          </p>
        </div>

        {/* Arrow column — only renders on md+ */}
        <div className="hidden items-center justify-center bg-[var(--color-card)] px-4 md:flex">
          <div
            aria-hidden
            className="relative h-px w-16"
            style={{
              background:
                "linear-gradient(90deg, var(--color-accent-agentic), var(--color-accent))",
            }}
          >
            <span className="absolute -right-1 top-1/2 -translate-y-1/2 text-[10px] text-[var(--color-accent)]">
              ▸
            </span>
          </div>
        </div>

        <div className="bg-[var(--color-card)] p-6">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--color-accent-trust)]" />
            Mitigation · engineering control
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
            {active.mitigation}
          </p>
        </div>
      </div>
    </div>
  );
}
