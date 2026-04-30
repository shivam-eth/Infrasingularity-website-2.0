"use client";

import { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionMarker } from "@/components/ui/SectionMarker";
import { faq } from "@/content/copy";
import { useScrollReveal } from "@/components/motion/useScrollReveal";

/**
 * FAQ — AEO/GEO optimized accordion.
 *
 * Uses <details>/<summary> semantics for:
 *   - Zero-JS SSR (the questions/answers are in the HTML payload)
 *   - Screen-reader + keyboard native
 *   - LLM crawlers read the full answer even when visually collapsed
 *
 * The FAQPage JSON-LD is emitted by the parent (layout or sibling),
 * not this component, so SEO runs independent of rendering.
 */
export function FAQ() {
  const rootRef = useRef<HTMLElement>(null);
  useScrollReveal(rootRef, { selector: "[data-reveal]", stagger: 0.04 });

  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      ref={rootRef}
      id="faq"
      aria-labelledby="faq-heading"
      className="relative py-20 md:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Heading column */}
          <div className="lg:col-span-5">
            <div data-reveal>
              <SectionMarker number="08" label={faq.eyebrow} tone="accent" />
            </div>
            <h2
              id="faq-heading"
              data-reveal
              className="mt-6 font-display-editorial text-4xl font-light leading-[1.05] tracking-tight text-balance text-[var(--color-text-primary)] sm:text-5xl"
            >
              {faq.title}
            </h2>
            <p
              data-reveal
              className="mt-5 max-w-md text-[15px] leading-[1.7] text-[var(--color-text-secondary)] text-pretty"
            >
              Don&rsquo;t see your question? The operations desk replies
              within one business day —{" "}
              <a
                href="/contact"
                className="text-[var(--color-accent)] underline-offset-4 hover:underline"
              >
                ask us directly
              </a>
              .
            </p>
          </div>

          {/* Q&A column */}
          <dl className="divide-y divide-[var(--color-border-subtle)] lg:col-span-7">
            {faq.items.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q} data-reveal>
                  <dt>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${i}`}
                      className="group flex w-full items-start justify-between gap-6 py-5 text-left transition-colors hover:text-[var(--color-text-primary)]"
                    >
                      <span
                        className={`font-display-editorial text-[1.25rem] font-light leading-snug tracking-tight transition-colors sm:text-[1.375rem] ${
                          isOpen
                            ? "text-[var(--color-text-primary)]"
                            : "text-[var(--color-text-primary)]/90 group-hover:text-[var(--color-text-primary)]"
                        }`}
                      >
                        {item.q}
                      </span>
                      <span
                        aria-hidden
                        className={`mt-1 flex h-7 w-7 flex-none items-center justify-center rounded-full border text-[var(--color-text-muted)] transition-all duration-300 ease-out group-hover:border-[var(--color-accent)]/40 group-hover:text-[var(--color-accent)] ${
                          isOpen
                            ? "rotate-45 border-[var(--color-accent)]/50 text-[var(--color-accent)]"
                            : "border-[var(--color-border-subtle)]"
                        }`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  </dt>
                  <dd
                    id={`faq-a-${i}`}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-prose pb-5 text-[15px] leading-[1.7] text-[var(--color-text-secondary)] text-pretty">
                        {item.a}
                      </p>
                    </div>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </Container>
    </section>
  );
}

/**
 * Server-renderable FAQPage JSON-LD emitter. Include once per page
 * that renders <FAQ />. Kept separate so it renders as a <script>
 * tag in the static HTML (LLMs + crawlers parse it pre-JS).
 */
export function FAQJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: i.a,
      },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
