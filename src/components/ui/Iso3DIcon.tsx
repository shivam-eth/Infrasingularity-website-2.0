"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/components/motion/gsap-register";
import { useReducedMotion } from "@/components/motion/useReducedMotion";

type Variant = "validator" | "naas" | "rpc" | "clusters";

type Props = {
  variant: Variant;
  /** Accent color var to theme the top face. Defaults to --color-accent. */
  accent?: string;
  className?: string;
};

/**
 * Isometric 3D-looking SVG icons. Each variant is a layered composition
 * (top / left / right faces) that reads as a volumetric object on a glass card.
 * GSAP drives a subtle idle float + a hover lift/spin so the icon feels
 * physical rather than pasted on.
 */
export function Iso3DIcon({ variant, accent, className }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const floatEl = floatRef.current;
    const spinEl = spinRef.current;
    const rootEl = rootRef.current;
    if (!floatEl || !spinEl || !rootEl || reduced) return;

    // Idle floating loop — breathes the icon so it doesn't feel static.
    const idle = gsap.to(floatEl, {
      y: -4,
      duration: 2.6,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });

    // Hover — lift + spin the inner layer. quickTo is cheap on every frame.
    const ryTo = gsap.quickTo(spinEl, "rotationY", { duration: 0.6, ease: "power3.out" });
    const liftTo = gsap.quickTo(floatEl, "y", { duration: 0.5, ease: "power3.out" });
    const scaleTo = gsap.quickTo(spinEl, "scale", { duration: 0.5, ease: "power3.out" });

    gsap.set(spinEl, { transformPerspective: 600, transformStyle: "preserve-3d" });

    // Parent card controls hover — listen on the closest `.group` ancestor so
    // the icon responds when the user hovers anywhere on the product card.
    const card = rootEl.closest<HTMLElement>(".group") ?? rootEl;
    const onEnter = () => {
      idle.pause();
      liftTo(-10);
      ryTo(18);
      scaleTo(1.08);
    };
    const onLeave = () => {
      liftTo(0);
      ryTo(0);
      scaleTo(1);
      idle.play();
    };
    const onMove = (e: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      ryTo(18 + px * 14);
    };

    card.addEventListener("pointerenter", onEnter);
    card.addEventListener("pointerleave", onLeave);
    card.addEventListener("pointermove", onMove);

    return () => {
      idle.kill();
      card.removeEventListener("pointerenter", onEnter);
      card.removeEventListener("pointerleave", onLeave);
      card.removeEventListener("pointermove", onMove);
    };
  }, [reduced]);

  const accentColor = accent ?? "var(--color-accent)";

  return (
    <div
      ref={rootRef}
      className={className}
      style={{ perspective: 700, width: 72, height: 72 }}
    >
      <div ref={floatRef} style={{ width: "100%", height: "100%" }}>
        <div
          ref={spinRef}
          style={{
            width: "100%",
            height: "100%",
            transformStyle: "preserve-3d",
          }}
        >
          <Shape variant={variant} accent={accentColor} />
        </div>
      </div>
    </div>
  );
}

function Shape({ variant, accent }: { variant: Variant; accent: string }) {
  // Common palette: top = accent, left = mid, right = dark
  const top = accent;
  const left = `color-mix(in oklab, ${accent} 55%, #0a0d12)`;
  const right = `color-mix(in oklab, ${accent} 25%, #05070a)`;
  const edge = `color-mix(in oklab, ${accent} 80%, white 20%)`;

  if (variant === "validator") {
    // Stacked cube cluster — validator keys / HSM shape
    return (
      <svg viewBox="0 0 100 100" width="100%" height="100%">
        <defs>
          <linearGradient id="v-top" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor={top} stopOpacity="0.95" />
            <stop offset="100%" stopColor={edge} stopOpacity="0.85" />
          </linearGradient>
        </defs>
        {/* Back cube */}
        <g opacity="0.55">
          <polygon points="30,22 50,14 70,22 50,30" fill="url(#v-top)" />
          <polygon points="30,22 50,30 50,46 30,38" fill={left} />
          <polygon points="70,22 50,30 50,46 70,38" fill={right} />
        </g>
        {/* Front cube */}
        <polygon points="25,48 50,38 75,48 50,58" fill="url(#v-top)" />
        <polygon points="25,48 50,58 50,84 25,74" fill={left} />
        <polygon points="75,48 50,58 50,84 75,74" fill={right} />
        {/* Highlight line */}
        <line x1="25" y1="48" x2="50" y2="58" stroke={edge} strokeWidth="0.6" opacity="0.6" />
      </svg>
    );
  }

  if (variant === "naas") {
    // Server rack — stacked slabs
    return (
      <svg viewBox="0 0 100 100" width="100%" height="100%">
        <defs>
          <linearGradient id="n-top" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor={top} stopOpacity="0.95" />
            <stop offset="100%" stopColor={edge} stopOpacity="0.8" />
          </linearGradient>
        </defs>
        {[0, 1, 2].map((i) => {
          const y = 28 + i * 16;
          return (
            <g key={i}>
              <polygon
                points={`25,${y} 50,${y - 8} 75,${y} 50,${y + 8}`}
                fill="url(#n-top)"
              />
              <polygon
                points={`25,${y} 50,${y + 8} 50,${y + 14} 25,${y + 6}`}
                fill={left}
              />
              <polygon
                points={`75,${y} 50,${y + 8} 50,${y + 14} 75,${y + 6}`}
                fill={right}
              />
              {/* LED */}
              <circle
                cx={29 + i * 0.5}
                cy={y + 3}
                r="1.2"
                fill={top}
                opacity="0.9"
              />
            </g>
          );
        })}
      </svg>
    );
  }

  if (variant === "rpc") {
    // Lightning pyramid — sharp, low-latency feel
    return (
      <svg viewBox="0 0 100 100" width="100%" height="100%">
        <defs>
          <linearGradient id="r-top" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor={top} stopOpacity="1" />
            <stop offset="100%" stopColor={edge} stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="r-bolt" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="0.95" />
            <stop offset="100%" stopColor={top} stopOpacity="0.9" />
          </linearGradient>
        </defs>
        {/* Base platform */}
        <polygon points="20,68 50,56 80,68 50,80" fill="url(#r-top)" opacity="0.9" />
        <polygon points="20,68 50,80 50,86 20,74" fill={left} />
        <polygon points="80,68 50,80 50,86 80,74" fill={right} />
        {/* Pyramid sides */}
        <polygon points="20,68 50,56 50,20" fill={left} opacity="0.85" />
        <polygon points="80,68 50,56 50,20" fill={right} opacity="0.9" />
        <polygon points="50,20 50,56 80,68" fill="url(#r-top)" opacity="0.25" />
        {/* Lightning bolt on the front face */}
        <polygon
          points="52,32 44,54 50,54 46,68 58,44 52,44"
          fill="url(#r-bolt)"
          opacity="0.95"
        />
      </svg>
    );
  }

  // clusters — networked node ring
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <defs>
        <radialGradient id="c-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={edge} stopOpacity="1" />
          <stop offset="100%" stopColor={top} stopOpacity="0.7" />
        </radialGradient>
      </defs>
      {/* Connecting lines */}
      {[
        [20, 30],
        [80, 30],
        [20, 70],
        [80, 70],
        [50, 14],
        [50, 86],
      ].map(([x, y], i) => (
        <line
          key={i}
          x1={50}
          y1={50}
          x2={x}
          y2={y}
          stroke={top}
          strokeWidth="0.8"
          opacity="0.45"
        />
      ))}
      {/* Satellite nodes */}
      {[
        [20, 30, 5],
        [80, 30, 5],
        [20, 70, 5],
        [80, 70, 5],
        [50, 14, 4.5],
        [50, 86, 4.5],
      ].map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r as number} fill={left} />
          <circle cx={(x as number) - 1} cy={(y as number) - 1} r={(r as number) * 0.45} fill={edge} opacity="0.9" />
        </g>
      ))}
      {/* Central node */}
      <circle cx="50" cy="50" r="11" fill={right} />
      <circle cx="50" cy="50" r="9" fill="url(#c-core)" />
      <circle cx="47" cy="47" r="3" fill="white" opacity="0.6" />
    </svg>
  );
}
