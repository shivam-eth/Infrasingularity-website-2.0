import Link from "next/link";
import { Container } from "./Container";

const columns = [
  {
    title: "Product",
    items: [
      { label: "Protocol Validators", href: "/validators" },
      { label: "Validator Infrastructure", href: "/infrastructure/validator" },
      { label: "RPC Infrastructure", href: "/infrastructure/rpc" },
      { label: "Node-as-a-Service", href: "/infrastructure/node-as-a-service" },
      { label: "Agentic Infrastructure", href: "/agentic" },
    ],
  },
  {
    title: "Networks",
    items: [
      { label: "All networks", href: "/networks" },
      { label: "Canton", href: "/networks#canton" },
      { label: "Symbiotic", href: "/networks#symbiotic" },
      { label: "EigenLayer", href: "/networks#eigenlayer" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
      { label: "Press", href: "/contact?type=press" },
    ],
  },
  {
    title: "Resources",
    items: [
      { label: "Security", href: "/security" },
      { label: "Status", href: "/status" },
      { label: "2025 Operations Report", href: "/report/2025" },
      { label: "Responsible disclosure", href: "mailto:security@infrasingularity.com" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-32 border-t border-[var(--color-border-subtle)] py-16">
      <Container>
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2">
            <div className="flex items-center gap-2">
              <div className="relative h-6 w-6">
                <div className="absolute inset-0 rounded-full bg-[var(--color-accent)]/20" />
                <div className="absolute inset-[3px] rounded-full bg-[var(--color-accent)]/80" />
                <div className="absolute inset-[6px] rounded-full bg-[var(--color-canvas)]" />
              </div>
              <span className="font-display text-[15px] font-medium">InfraSingularity</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-[var(--color-text-secondary)]">
              Validator operations and agent-ready infrastructure for Web3 protocols.
            </p>
            <p className="mt-6 text-sm text-[var(--color-text-muted)]">
              contact@infrasingularity.com
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                {col.title}
              </div>
              <ul className="mt-4 space-y-2">
                {col.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[var(--color-border-subtle)] pt-6 text-xs text-[var(--color-text-muted)] md:flex-row">
          <div>© {new Date().getFullYear()} InfraSingularity. All rights reserved.</div>
          <div className="flex gap-5">
            <Link href="https://twitter.com" className="hover:text-[var(--color-text-primary)]">Twitter</Link>
            <Link href="https://linkedin.com" className="hover:text-[var(--color-text-primary)]">LinkedIn</Link>
            <Link href="mailto:privacy@infrasingularity.com" className="hover:text-[var(--color-text-primary)]">Privacy</Link>
            <Link href="mailto:legal@infrasingularity.com" className="hover:text-[var(--color-text-primary)]">Legal</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
