import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

// Fraunces variable serif — editorial display typeface.
// Axes: opsz (optical size), SOFT (softness), WONK (quirk).
// We keep SOFT moderate and WONK off for institutional restraint.
const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["SOFT", "opsz"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

// Resolve the canonical site URL for metadata, OG, and JSON-LD.
// Precedence:
//   1. NEXT_PUBLIC_SITE_URL  — set this in Vercel for a stable preview/prod URL
//   2. VERCEL_URL            — Vercel's auto-generated per-deploy URL
//   3. fallback production host
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://infrasingularity.com");

// Preview deployments should not be indexed by search engines.
const IS_PRODUCTION_DEPLOY = process.env.VERCEL_ENV === "production" || !process.env.VERCEL_ENV;

export const metadata: Metadata = {
  title: {
    default: "InfraSingularity — Validator Operations for Web3 Protocols",
    template: "%s — InfraSingularity",
  },
  description:
    "We operate validators and RPC for 50+ mainnet networks — and we're building the endpoints, payments, and settlement the agent economy will transact through.",
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  openGraph: {
    title: "InfraSingularity — Validator Operations for Web3 Protocols",
    description:
      "Validator operations and RPC for 50+ mainnet networks. Agent-ready infrastructure, built on top.",
    type: "website",
    url: SITE_URL,
    siteName: "InfraSingularity",
  },
  twitter: {
    card: "summary_large_image",
    title: "InfraSingularity — Validator Operations for Web3 Protocols",
    description:
      "Validator operations and RPC for 50+ mainnet networks. Agent-ready infrastructure, built on top.",
  },
  robots: IS_PRODUCTION_DEPLOY
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true },
  keywords: [
    "validator operations",
    "web3 infrastructure",
    "RPC",
    "agentic infrastructure",
    "staking infrastructure",
    "node operator",
  ],
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "InfraSingularity",
  url: SITE_URL,
  logo: `${SITE_URL}/icon`,
  description:
    "Validator operations and RPC for 50+ mainnet Web3 networks, and agent-ready infrastructure built on top.",
  sameAs: [] as string[],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[var(--color-accent)] focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-[#0a0a0a]"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          // JSON.stringify is safe here — no user input
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
