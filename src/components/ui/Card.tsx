"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";
import { useTiltHover } from "@/components/motion/useTiltHover";

export function Card({
  children,
  className,
  tilt = false,
  glow = false,
}: {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
  glow?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useTiltHover(tilt ? (ref as React.RefObject<HTMLElement>) : { current: null }, { max: 4 });

  return (
    <div
      ref={ref}
      className={cn(
        "group relative rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-card)]/70 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-[var(--color-border-strong)]",
        glow &&
          "before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:opacity-0 before:transition-opacity before:duration-500 before:[background:radial-gradient(600px_circle_at_var(--x,50%)_var(--y,50%),rgba(110,231,255,0.08),transparent_40%)] hover:before:opacity-100",
        className
      )}
      onPointerMove={
        glow
          ? (e) => {
              const r = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
              (e.currentTarget as HTMLDivElement).style.setProperty(
                "--x",
                `${e.clientX - r.left}px`
              );
              (e.currentTarget as HTMLDivElement).style.setProperty(
                "--y",
                `${e.clientY - r.top}px`
              );
            }
          : undefined
      }
    >
      {children}
    </div>
  );
}
