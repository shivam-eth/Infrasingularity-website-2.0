import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { ScrollChrome } from "@/components/layout/ScrollChrome";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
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

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A0A0A",
};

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

// Structured data — multiple graph nodes in one JSON-LD payload.
// Organization + WebSite + core Service entries. Keep names + URLs
// stable so LLMs reconcile across crawls.
const structuredDataJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "InfraSingularity",
      url: SITE_URL,
      logo: `${SITE_URL}/icon`,
      description:
        "Institutional validator operations, low-latency RPC, and agent-native infrastructure for 50+ mainnet Web3 networks.",
      sameAs: [
        "https://www.linkedin.com/company/infrasingularity",
        "https://twitter.com/infrasingularity",
        "https://github.com/infrasingularity",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        email: "product@infrasingularity.com",
        contactType: "customer support",
        availableLanguage: "English",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "InfraSingularity",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-US",
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/search?q={search_term_string}` },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service-validator`,
      name: "Validator Infrastructure",
      serviceType: "Blockchain Validator Operations",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "Global",
      description:
        "Institutional validator infrastructure across 50+ mainnets with a 99.99% uptime SLA and zero slashing incidents on record. HSM-backed key custody, multi-region clusters, third-party audited.",
      url: `${SITE_URL}/infrastructure/validator`,
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service-rpc`,
      name: "RPC Infrastructure",
      serviceType: "Blockchain RPC / Node-as-a-Service",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "Global",
      description:
        "Low-latency RPC infrastructure delivering ~37ms median response from 12 regions. Dedicated throughput tiers, WebSocket, archive, and trace RPC support across 50+ networks.",
      url: `${SITE_URL}/infrastructure/rpc`,
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service-agentic`,
      name: "Agentic RPC",
      serviceType: "Autonomous Agent Settlement Infrastructure",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "Global",
      description:
        "Intent-based RPC endpoint for autonomous agents. Accepts a single intent, resolves pricing, signs under scoped authority, and settles on-chain — in one round trip. Private beta.",
      url: `${SITE_URL}/agentic`,
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service-naas`,
      name: "Node-as-a-Service",
      serviceType: "Blockchain Node Infrastructure",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "Global",
      description:
        "Full nodes, archive nodes, and indexers across 50+ networks. Pay-as-you-go pricing with SLA-backed uptime, webhooks, WebSocket subscriptions, and archive support.",
      url: `${SITE_URL}/infrastructure/node-as-a-service`,
    },
  ],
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
        <ScrollChrome />
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <CommandPalette />
        <CookieBanner />
        <script
          type="application/ld+json"
          // JSON.stringify is safe here — no user input
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredDataJsonLd) }}
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
