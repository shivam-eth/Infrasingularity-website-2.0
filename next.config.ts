import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/report", destination: "/", permanent: true },
      { source: "/report/2025", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
