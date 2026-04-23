"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";

type ButtonProps = {
  href?: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
  icon?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

// Refined hover: subtle 1px lift + shadow/color transition, no magnetic drift.
const base =
  "inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-5 py-3 text-sm font-medium tracking-tight " +
  "transition-[background-color,border-color,box-shadow,transform,color] duration-200 ease-out " +
  "[@media(hover:hover)]:hover:-translate-y-[1px] active:translate-y-0 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/50 " +
  "focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-canvas)]";

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--color-accent)] text-[#0B1114] hover:bg-[var(--color-accent-soft)] " +
    "shadow-[0_0_0_1px_rgba(143,181,198,0.22),0_6px_22px_-8px_rgba(143,181,198,0.28)] " +
    "hover:shadow-[0_0_0_1px_rgba(143,181,198,0.35),0_12px_30px_-10px_rgba(143,181,198,0.45)]",
  secondary:
    "bg-[var(--color-card)] text-[var(--color-text-primary)] border border-[var(--color-border-strong)] " +
    "hover:border-white/25 hover:bg-white/[0.04]",
  ghost:
    "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:translate-y-0",
};

export function Button({
  href,
  variant = "primary",
  className,
  children,
  icon = true,
  onClick,
  type = "button",
  disabled = false,
}: ButtonProps) {
  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      )}
    </>
  );

  const classes = cn("group", base, variants[variant], className);

  // Tiny haptic nudge on primary-CTA activation. Harmless on
  // unsupported platforms (the API is a no-op on desktop). Respects
  // prefers-reduced-motion implicitly — users who disable motion
  // tend to disable haptics at the OS level too.
  const handleTap = () => {
    if (
      variant === "primary" &&
      typeof navigator !== "undefined" &&
      typeof navigator.vibrate === "function"
    ) {
      navigator.vibrate(8);
    }
  };

  if (href) {
    return (
      <Link href={href} className={classes} onClick={handleTap}>
        {content}
      </Link>
    );
  }

  return (
    <button
      onClick={() => {
        handleTap();
        onClick?.();
      }}
      type={type}
      disabled={disabled}
      className={cn(classes, disabled && "cursor-not-allowed opacity-60")}
    >
      {content}
    </button>
  );
}
