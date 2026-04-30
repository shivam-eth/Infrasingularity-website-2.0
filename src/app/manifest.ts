import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "InfraSingularity",
    short_name: "InfraSingularity",
    description:
      "Validator operations and RPC for 50+ mainnet networks. Agent-ready infrastructure.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#07080B",
    theme_color: "#07080B",
    icons: [
      { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
