"use client";

import { useRef } from "react";
import { Check } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { useScrollReveal } from "@/components/motion/useScrollReveal";
import type { ProductDetail as Detail } from "@/content/products";

export function ProductDetail({ product }: { product: Detail }) {
  const rootRef = useRef<HTMLElement>(null);
  useScrollReveal(rootRef, { selector: "[data-reveal]", stagger: 0.08 });

  return (
    <section ref={rootRef} className="relative py-20 md:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-16">
          <div data-reveal className="lg:col-span-3">
            <Eyebrow tone="accent">Features</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-medium leading-[1.1] tracking-tight sm:text-4xl">
              What you get.
            </h2>
            <ul className="mt-10 space-y-6">
              {product.features.map((f) => (
                <li key={f.title} data-reveal className="flex gap-4">
                  <div className="mt-1 flex h-6 w-6 flex-none items-center justify-center rounded-full border border-[var(--color-accent)]/40 bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                    <Check className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <div className="font-display text-base font-medium tracking-tight">
                      {f.title}
                    </div>
                    <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                      {f.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div data-reveal className="mt-10">
              <Button href={product.ctaPrimary.href} variant="primary">
                {product.ctaPrimary.label}
              </Button>
            </div>
          </div>

          <div data-reveal className="lg:col-span-2">
            <div className="rounded-[var(--radius-card)] border border-[var(--color-border-subtle)] bg-[var(--color-elevated)]/60 p-6 backdrop-blur-sm lg:sticky lg:top-28">
              <Eyebrow>Specs</Eyebrow>
              <dl className="mt-4 divide-y divide-[var(--color-border-subtle)]">
                {product.specs.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-center justify-between py-3"
                  >
                    <dt className="text-sm text-[var(--color-text-secondary)]">
                      {s.label}
                    </dt>
                    <dd className="font-mono text-sm text-[var(--color-text-primary)]">
                      {s.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
