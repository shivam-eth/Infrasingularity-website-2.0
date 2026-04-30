"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Rocket,
  ShieldCheck,
  Handshake,
  Activity,
  KeyRound,
} from "lucide-react";
import { gsap, ScrollTrigger } from "@/components/motion/gsap-register";
import { Container } from "@/components/layout/Container";
import { SectionMarker } from "@/components/ui/SectionMarker";
import { Button } from "@/components/ui/Button";
import { protocolOps as staking } from "@/content/copy";
import { useReducedMotion } from "@/components/motion/useReducedMotion";

const icons = [Rocket, ShieldCheck, Handshake, Activity, KeyRound];

/**
 * InstitutionalStaking — "The 5 Operating Principles"
 *
 * Scrollytelling layout:
 *   - Left (sticky on desktop): a single oversized serif headline that
 *     crossfades as the active capability changes.
 *   - Right (scrolls): five capability cards.
 *
 * Transition strategy:
 *   - `displayActive` drives what renders. It only updates while the
 *     headline is invisible (opacity 0) — so there is no content snap.
 *   - GSAP runs: fade-out → React updates DOM → fade-in. Clean crossfade,
 *     zero flicker, no key= remount.
 *   - `activeRef` is updated immediately on scroll to prevent double-fires
 *     during fast scrolling.
 */
export function InstitutionalStaking() {
  const rootRef        = useRef<HTMLElement>(null);
  const headlineRef    = useRef<HTMLQuoteElement>(null);
  const counterRef     = useRef<HTMLDivElement>(null);
  const railRef        = useRef<HTMLOListElement>(null);
  const isAnimating    = useRef(false);
  const activeRef      = useRef(0);
  const reduced        = useReducedMotion();

  // displayActive drives rendering — updated only when el is invisible.
  const [displayActive, setDisplayActive] = useState(0);

  const switchTo = useCallback(
    (i: number) => {
      if (i === activeRef.current) return;
      activeRef.current = i;

      if (reduced || !headlineRef.current) {
        setDisplayActive(i);
        return;
      }

      // If already animating, snap immediately so we don't queue stale states.
      if (isAnimating.current) {
        gsap.killTweensOf([headlineRef.current, counterRef.current]);
        isAnimating.current = false;
      }

      isAnimating.current = true;
      const els = [headlineRef.current, counterRef.current].filter(Boolean);

      // Phase 1 — fade out current content (120ms).
      gsap.to(els, {
        opacity: 0,
        y: -7,
        duration: 0.12,
        ease: "power2.in",
        onComplete: () => {
          // Phase 2 — React re-renders with new content while el is invisible.
          setDisplayActive(i);

          // Phase 3 — fade in new content (next frame, so DOM has settled).
          requestAnimationFrame(() => {
            gsap.fromTo(
              els,
              { opacity: 0, y: 10 },
              {
                opacity: 1,
                y: 0,
                duration: 0.38,
                ease: "power3.out",
                onComplete: () => {
                  isAnimating.current = false;
                },
              }
            );
          });
        },
      });
    },
    [reduced]
  );

  useEffect(() => {
    if (!rootRef.current) return;

    const ctx = gsap.context(() => {
      // Reveal — every [data-reveal] element rises on enter.
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 16,
          autoAlpha: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });

      if (reduced) return;

      // Card tracker — fires switchTo when a card crosses viewport centre.
      const cards = gsap.utils.toArray<HTMLElement>("[data-capability]");
      cards.forEach((card, i) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => switchTo(i),
          onEnterBack: () => switchTo(i),
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reduced, switchTo]);

  const activeCap = staking.capabilities[displayActive];

  return (
    <section
      ref={rootRef}
      id="protocol-validators"
      className="relative pt-16 pb-20 md:pt-20 md:pb-24"
    >
      <Container>
        <div data-reveal>
          <SectionMarker number="02" label="Operating Principles" tone="accent" />
        </div>
        <h2
          data-reveal
          className="mt-6 max-w-3xl font-display-editorial text-4xl font-light leading-[1.05] tracking-tight text-balance text-[var(--color-text-primary)] sm:text-5xl lg:text-[3.5rem]"
        >
          {staking.title}
        </h2>
        <p
          data-reveal
          className="mt-5 max-w-2xl text-[17px] leading-[1.65] text-[var(--color-text-secondary)] text-pretty"
        >
          {staking.sub}
        </p>

        {/* Scrollytelling grid */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-12">

          {/* Sticky headline column — desktop only */}
          <aside className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-32">

              {/* Counter — ref'd for GSAP fade */}
              <div
                ref={counterRef}
                aria-hidden
                className="mb-6 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]"
              >
                {String(displayActive + 1).padStart(2, "0")} / 05 ·{" "}
                {activeCap.title}
              </div>

              {/* Headline — GSAP crossfade target. No key= remount. */}
              <blockquote
                ref={headlineRef}
                className="font-display-editorial text-[2.25rem] font-light leading-[1.08] tracking-tight text-balance text-[var(--color-text-primary)] xl:text-[2.75rem]"
              >
                <span className="text-[var(--color-accent)]">"</span>
                {activeCap.headline}
                <span className="text-[var(--color-accent)]">"</span>
              </blockquote>

              {/* Progress rail */}
              <ol
                ref={railRef}
                className="mt-10 flex items-center gap-2"
                aria-hidden
              >
                {staking.capabilities.map((_, i) => (
                  <li
                    key={i}
                    className={`h-[2px] flex-1 rounded-full transition-colors duration-500 ${
                      i <= displayActive
                        ? "bg-[var(--color-accent)]"
                        : "bg-[var(--color-border-subtle)]"
                    }`}
                  />
                ))}
              </ol>
            </div>
          </aside>

          {/* Capability cards */}
          <ol className="lg:col-span-7 lg:space-y-10">
            {staking.capabilities.map((cap, i) => {
              const Icon = icons[i % icons.length];
              const isActive = i === displayActive;
              return (
                <li
                  key={cap.title}
                  data-capability
                  data-reveal
                  className={`relative mb-8 rounded-[var(--radius-card)] border p-6 transition-colors duration-500 lg:mb-0 lg:p-8 ${
                    isActive
                      ? "border-[var(--color-accent)]/30 bg-[var(--color-elevated)]/70"
                      : "border-[var(--color-border-subtle)] bg-[var(--color-card)]/50"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-card)]">
                      <Icon
                        className={`h-5 w-5 transition-colors duration-500 ${
                          isActive
                            ? "text-[var(--color-accent)]"
                            : "text-[var(--color-text-muted)]"
                        }`}
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                        {String(i + 1).padStart(2, "0")} · {cap.title}
                      </div>

                      {/* Mobile-only inline headline */}
                      <h3 className="mt-3 font-display-editorial text-[1.5rem] font-light leading-[1.15] tracking-tight text-[var(--color-text-primary)] lg:hidden">
                        <span className="text-[var(--color-accent)]">"</span>
                        {cap.headline}
                        <span className="text-[var(--color-accent)]">"</span>
                      </h3>

                      <p className="mt-3 text-[15px] leading-[1.7] text-[var(--color-text-secondary)] text-pretty">
                        {cap.body}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div data-reveal className="mt-14 flex flex-wrap gap-3 lg:mt-20">
          {staking.ctas.map((c) => (
            <Button key={c.href} href={c.href} variant={c.variant}>
              {c.label}
            </Button>
          ))}
        </div>
      </Container>
    </section>
  );
}
