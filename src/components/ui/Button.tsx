"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { useMagneticHover } from "@/components/motion/useMagneticHover";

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

const base =
  "inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-5 py-3 text-sm font-medium tracking-tight transition-colors duration-200 will-change-transform";

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--color-accent)] text-[#0B1114] hover:bg-[var(--color-accent-soft)] shadow-[0_0_0_1px_rgba(143,181,198,0.22),0_6px_22px_-8px_rgba(143,181,198,0.28)]",
  secondary:
    "bg-[var(--color-card)] text-[var(--color-text-primary)] border border-[var(--color-border-strong)] hover:border-white/25 hover:bg-white/[0.03]",
  ghost:
    "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]",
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
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
  useMagneticHover(ref as React.RefObject<HTMLElement>, { strength: 0.25, max: 6 });

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      )}
    </>
  );

  const classes = cn("group", base, variants[variant], className);

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        ref={ref as React.RefObject<HTMLAnchorElement>}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      onClick={onClick}
      type={type}
      disabled={disabled}
      className={cn(classes, disabled && "cursor-not-allowed opacity-60")}
      ref={ref as React.RefObject<HTMLButtonElement>}
    >
      {content}
    </button>
  );
}
