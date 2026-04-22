"use client";

import { useEffect, useMemo, useRef } from "react";
import { gsap } from "@/components/motion/gsap-register";
import { useReducedMotion } from "@/components/motion/useReducedMotion";

/**
 * Hero signature animation — a wireframe validator lattice.
 *
 *  - Isometric-ish grid of nodes drawn as small squares + connecting lines.
 *  - On mount, lines stroke-draw in, then nodes fade in staggered.
 *  - Once idle, a small subset of nodes pulse cyan on a random 2–4s cadence
 *    (the "attestation heartbeat"). Every ~6s one node flashes agentic-orange
 *    to represent an on-chain agent interaction.
 *  - Entire lattice parallax-shifts on scroll via the parent Hero's transform.
 *
 * This is pure SVG — no canvas — so it's accessible, scalable, and cheap to
 * animate (we only touch opacity/fill on a handful of nodes per frame).
 */
export function ValidatorLattice() {
  const svgRef = useRef<SVGSVGElement>(null);
  const reduced = useReducedMotion();

  // Fixed deterministic layout. 9 cols × 5 rows = 45 nodes. Slight jitter
  // baked in to break the grid feel while keeping SSR stable.
  const { nodes, links } = useMemo(() => buildLattice(9, 5), []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const ctx = gsap.context(() => {
      const nodeEls = svg.querySelectorAll<SVGElement>("[data-node]");
      const linkEls = svg.querySelectorAll<SVGPathElement>("[data-link]");

      if (reduced) {
        gsap.set(nodeEls, { opacity: 0.55 });
        gsap.set(linkEls, { opacity: 0.25 });
        return;
      }

      // Initial reveal ---------------------------------------------------
      gsap.set(nodeEls, { opacity: 0, scale: 0.5, transformOrigin: "center" });
      gsap.set(linkEls, {
        strokeDasharray: (_, t) => {
          const len = (t as SVGPathElement).getTotalLength?.() ?? 120;
          return `${len} ${len}`;
        },
        strokeDashoffset: (_, t) =>
          (t as SVGPathElement).getTotalLength?.() ?? 120,
        opacity: 0.5,
      });

      const intro = gsap.timeline({ defaults: { ease: "power2.out" } });
      intro
        .to(linkEls, {
          strokeDashoffset: 0,
          duration: 1.6,
          stagger: { each: 0.006, from: "random" },
        })
        .to(
          nodeEls,
          {
            opacity: 0.7,
            scale: 1,
            duration: 0.6,
            stagger: { each: 0.012, from: "center" },
          },
          "-=1.1"
        );

      // Heartbeat — random subset pulse cyan ----------------------------
      const heartbeat = () => {
        const pick = gsap.utils.random(0, nodeEls.length - 1, 1);
        const target = nodeEls[pick];
        if (!target) return;
        gsap.fromTo(
          target,
          { scale: 1, opacity: 0.7 },
          {
            scale: 1.6,
            opacity: 1,
            duration: 0.4,
            yoyo: true,
            repeat: 1,
            ease: "power2.out",
            onComplete: () => {
              gsap.to(target, { opacity: 0.7, duration: 0.5 });
            },
          }
        );
      };

      // Agentic flash — a single node flashes warm and trails a glow ----
      const agenticFlash = () => {
        const pick = gsap.utils.random(0, nodeEls.length - 1, 1);
        const target = nodeEls[pick];
        if (!target) return;
        gsap.fromTo(
          target,
          {
            fill: "var(--color-accent)",
            scale: 1,
            opacity: 0.7,
          },
          {
            fill: "var(--color-accent-agentic)",
            scale: 2.2,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
            onComplete: () => {
              gsap.to(target, {
                fill: "var(--color-accent)",
                scale: 1,
                opacity: 0.7,
                duration: 1.1,
                ease: "power2.out",
              });
            },
          }
        );
      };

      const heartbeatInterval = window.setInterval(heartbeat, 650);
      const agenticInterval = window.setInterval(agenticFlash, 5200);

      return () => {
        window.clearInterval(heartbeatInterval);
        window.clearInterval(agenticInterval);
      };
    }, svg);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden"
    >
      {/* Ambient glow behind the lattice */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 50% at 50% 40%, rgba(143,181,198,0.10), transparent 60%), radial-gradient(ellipse 35% 40% at 50% 80%, rgba(158,179,191,0.06), transparent 60%)",
        }}
      />
      <svg
        ref={svgRef}
        viewBox="0 0 900 520"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-90"
      >
        <defs>
          <radialGradient id="node-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E8FBFF" stopOpacity="1" />
            <stop offset="100%" stopColor="#8FB5C6" stopOpacity="0.8" />
          </radialGradient>
        </defs>

        {/* Links */}
        <g>
          {links.map((l, i) => (
            <line
              key={i}
              data-link
              x1={l.x1}
              y1={l.y1}
              x2={l.x2}
              y2={l.y2}
              stroke="rgba(143,181,198,0.22)"
              strokeWidth={0.6}
            />
          ))}
        </g>

        {/* Nodes */}
        <g>
          {nodes.map((n, i) => (
            <circle
              key={i}
              data-node
              cx={n.x}
              cy={n.y}
              r={2.2}
              fill="var(--color-accent)"
            />
          ))}
        </g>
      </svg>
    </div>
  );
}

function buildLattice(cols: number, rows: number) {
  const pad = 80;
  const w = 900 - pad * 2;
  const h = 520 - pad * 2;
  const dx = w / (cols - 1);
  const dy = h / (rows - 1);

  const nodes: { x: number; y: number }[] = [];
  // Deterministic pseudo-random jitter so SSR & client match.
  const jitter = (i: number) => ((i * 1103515245 + 12345) % 2147483647) / 2147483647 - 0.5;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      const jx = jitter(idx) * 10;
      const jy = jitter(idx + 999) * 10;
      nodes.push({ x: pad + c * dx + jx, y: pad + r * dy + jy });
    }
  }

  const links: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i = r * cols + c;
      const node = nodes[i];
      // Right neighbor
      if (c < cols - 1) {
        const n2 = nodes[i + 1];
        links.push({ x1: node.x, y1: node.y, x2: n2.x, y2: n2.y });
      }
      // Down neighbor
      if (r < rows - 1) {
        const n2 = nodes[i + cols];
        links.push({ x1: node.x, y1: node.y, x2: n2.x, y2: n2.y });
      }
      // Diagonal (skipped on alternating rows for isometric feel)
      if (c < cols - 1 && r < rows - 1 && (c + r) % 2 === 0) {
        const n2 = nodes[i + cols + 1];
        links.push({ x1: node.x, y1: node.y, x2: n2.x, y2: n2.y });
      }
    }
  }

  return { nodes, links };
}
