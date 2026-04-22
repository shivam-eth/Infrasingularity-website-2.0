import type { MetadataRoute } from "next";

const BASE = "https://infrasingularity.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE}/validators`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/infrastructure`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/agentic`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/networks`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${BASE}/infrastructure/validator`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/infrastructure/node-as-a-service`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/infrastructure/rpc`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/infrastructure/clusters`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];

  return staticRoutes;
}
