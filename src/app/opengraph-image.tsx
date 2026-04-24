import { ImageResponse } from "next/og";

/**
 * Default OG image — brass on near-black, editorial layout.
 * Applied to any route that doesn't define its own opengraph-image.
 */

export const runtime = "edge";
export const alt =
  "InfraSingularity — Institutional infrastructure for every protocol";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#07080B",
          color: "#F4F1EA",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        {/* Faint grid — editorial engraving */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(201,168,106,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,106,0.04) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            display: "flex",
          }}
        />

        {/* Top rule */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: "ui-monospace, monospace",
            fontSize: 18,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#B8B4AA",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: 999,
                background: "#C9A86A",
                display: "flex",
              }}
            />
            <span style={{ color: "#F4F1EA", letterSpacing: "-0.005em", fontFamily: "Georgia, serif", textTransform: "none", fontSize: 22 }}>
              InfraSingularity
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                background: "#6FE0A6",
                display: "flex",
              }}
            />
            <span>52 / 52 networks · live</span>
          </div>
        </div>

        {/* Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 84,
            lineHeight: 1.02,
            letterSpacing: "-0.02em",
            fontWeight: 300,
            color: "#F4F1EA",
            fontStyle: "italic",
            position: "relative",
          }}
        >
          <span>Institutional infrastructure</span>
          <span>for every protocol —</span>
          <span style={{ color: "#C9A86A" }}>operated like it&rsquo;s Tuesday.</span>
        </div>

        {/* Bottom rule — stats */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid #1a1c22",
            paddingTop: 28,
            fontFamily: "ui-monospace, monospace",
            fontSize: 14,
            color: "#6F6A5F",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", gap: 56 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span>Uptime</span>
              <span style={{ color: "#F4F1EA", fontSize: 32, letterSpacing: 0, fontFamily: "Georgia, serif", textTransform: "none" }}>99.99%</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span>RPC p50</span>
              <span style={{ color: "#F4F1EA", fontSize: 32, letterSpacing: 0, fontFamily: "Georgia, serif", textTransform: "none" }}>37ms</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span>Slashing</span>
              <span style={{ color: "#F4F1EA", fontSize: 32, letterSpacing: 0, fontFamily: "Georgia, serif", textTransform: "none" }}>0</span>
            </div>
          </div>
          <span>infrasingularity.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
