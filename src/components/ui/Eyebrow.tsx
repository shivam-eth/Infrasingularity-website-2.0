import { cn } from "@/lib/cn";

export function Eyebrow({
  children,
  className,
  tone = "neutral",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "neutral" | "accent" | "agentic";
}) {
  const tones = {
    neutral: "text-[var(--color-text-muted)]",
    accent: "text-[var(--color-accent)]",
    agentic: "text-[var(--color-accent-agentic)]",
  } as const;

  return (
    <span
      className={cn(
        "font-mono text-[11px] uppercase tracking-[0.18em]",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
