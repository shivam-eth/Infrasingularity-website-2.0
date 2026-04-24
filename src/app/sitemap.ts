import type { MetadataRoute } from "next";

const BASE = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://infrasingularity.com")
).replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE}/validators`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/infrastructure`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/agentic`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/status`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE}/security`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/networks`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/careers`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    { url: `${BASE}/report/2025`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${BASE}/infrastructure/validator`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/infrastructure/node-as-a-service`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/infrastructure/rpc`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/infrastructure/clusters`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];

  return staticRoutes;
}
