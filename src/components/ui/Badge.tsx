import { cn } from "@/lib/cn";

type Tone = "neutral" | "accent" | "agentic" | "trust";

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  const tones: Record<Tone, string> = {
    neutral:
      "border-[var(--color-border-strong)] text-[var(--color-text-secondary)]",
    accent:
      "border-[var(--color-accent)]/40 text-[var(--color-accent)] bg-[var(--color-accent)]/5",
    agentic:
      "border-[var(--color-accent-agentic)]/40 text-[var(--color-accent-agentic)] bg-[var(--color-accent-agentic)]/5",
    trust:
      "border-[var(--color-accent-trust)]/40 text-[var(--color-accent-trust)] bg-[var(--color-accent-trust)]/5",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em]",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
