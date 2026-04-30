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
      { src: "/icon", sizes: "32x32", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
