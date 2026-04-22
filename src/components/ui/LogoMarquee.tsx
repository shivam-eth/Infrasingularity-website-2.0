"use client";

import { Network } from "@/content/networks";

export function LogoMarquee({ items }: { items: Network[] }) {
  const loop = [...items, ...items];

  return (
    <div
      className="relative overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div className="marquee-track flex w-max gap-10 py-2">
        {loop.map((n, i) => (
          <span
            key={`${n.name}-${i}`}
            className="flex items-center gap-2 whitespace-nowrap font-display text-sm tracking-tight text-[var(--color-text-muted)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]/70" />
            {n.name}
          </span>
        ))}
      </div>
      <style>{`
        .marquee-track {
          animation: marquee 40s linear infinite;
        }
        .marquee-track:hover { animation-play-state: paused; }
        @keyframes marquee {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none; }
        }
      `}</style>
    </div>
  );
}
