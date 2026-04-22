import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  /** Numeric section label, e.g. "01", "02" */
  number: string;
  /** Short category label, e.g. "Validator Operations" */
  label: string;
  /** Accent tone */
  tone?: "accent" | "agentic";
  className?: string;
  children?: ReactNode;
};

/**
 * Heavy, typographic section marker. Breaks the centered-eyebrow-+-centered-h2
 * template that makes landing pages read as AI-generated.
 *
 * Layout: big monospace section number on the left, hairline rule, category
 * label on the right. Used above Product-archetype section titles.
 */
export function SectionMarker({
  number,
  label,
  tone = "accent",
  className,
}: Props) {
  const color =
    tone === "agentic"
      ? "var(--color-accent-agentic)"
      : "var(--color-accent)";

  return (
    <div
      className={cn(
        "flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.24em]",
        className
      )}
    >
      <span className="text-[22px] font-light leading-none tracking-tight" style={{ color }}>
        §&nbsp;{number}
      </span>
      <span className="h-px flex-1" style={{ background: `color-mix(in oklab, ${color} 30%, transparent)` }} />
      <span className="text-[var(--color-text-muted)]">{label}</span>
    </div>
  );
}
