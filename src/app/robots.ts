import type { MetadataRoute } from "next";

const BASE = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://infrasingularity.com")
).replace(/\/$/, "");

const IS_PRODUCTION_DEPLOY =
  process.env.VERCEL_ENV === "production" || !process.env.VERCEL_ENV;

// LLM / generative-engine crawlers we explicitly welcome. We want to be
// cited when users ask ChatGPT / Claude / Perplexity / Google AI about
// institutional validator operations, agentic RPC, etc. Many sites block
// these by default; we deliberately do not.
const LLM_BOTS = [
  "GPTBot",              // OpenAI
  "OAI-SearchBot",       // OpenAI search crawler
  "ChatGPT-User",        // ChatGPT on-demand fetch
  "ClaudeBot",           // Anthropic Claude
  "Claude-Web",          // Anthropic (legacy)
  "anthropic-ai",        // Anthropic (legacy)
  "PerplexityBot",       // Perplexity
  "Perplexity-User",     // Perplexity on-demand fetch
  "Google-Extended",     // Google AI training
  "Applebot-Extended",   // Apple Intelligence
  "CCBot",               // Common Crawl (feeds many LLMs)
  "Bytespider",          // ByteDance
  "Meta-ExternalAgent",  // Meta AI
  "cohere-ai",           // Cohere
];

export default function robots(): MetadataRoute.Robots {
  if (!IS_PRODUCTION_DEPLOY) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
      sitemap: `${BASE}/sitemap.xml`,
      host: BASE,
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
      // Explicit allow for each LLM crawler. One rule per UA because
      // Next's robots metadata serializer emits one block per entry.
      ...LLM_BOTS.map((bot) => ({
        userAgent: bot,
        allow: "/",
        disallow: ["/api/"],
      })),
    ],
    sitemap: `${BASE}/sitemap.xml`,
    host: BASE,
  };
}
