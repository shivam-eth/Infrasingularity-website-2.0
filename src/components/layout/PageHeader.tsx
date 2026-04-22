import { Container } from "./Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";

export function PageHeader({
  eyebrow,
  title,
  sub,
  tone = "accent",
  children,
  className,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  tone?: "accent" | "agentic" | "neutral";
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden pb-12 pt-40 md:pb-16 md:pt-48",
        className
      )}
    >
      {/* Radial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px]"
        style={{
          background:
            tone === "agentic"
              ? "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(158,179,191,0.14), transparent 60%)"
              : "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(143,181,198,0.12), transparent 60%)",
        }}
      />

      <Container>
        <div className="max-w-3xl">
          {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
          <h1 className="mt-4 font-display text-4xl font-medium leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {sub && (
            <p className="mt-5 max-w-2xl text-[17px] text-[var(--color-text-secondary)] text-pretty sm:text-lg">
              {sub}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
