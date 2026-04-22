import type { MetadataRoute } from "next";

const BASE = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://infrasingularity.com")
).replace(/\/$/, "");

const IS_PRODUCTION_DEPLOY =
  process.env.VERCEL_ENV === "production" || !process.env.VERCEL_ENV;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: IS_PRODUCTION_DEPLOY
      ? [{ userAgent: "*", allow: "/", disallow: ["/api/", "/_next/"] }]
      : [{ userAgent: "*", disallow: "/" }],
    sitemap: `${BASE}/sitemap.xml`,
    host: BASE,
  };
}
