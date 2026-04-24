import { ImageResponse } from "next/og";

/**
 * OG image for /status — emphasizes live telemetry with the
 * signal-live green accent in place of brass.
 */

export const runtime = "edge";
export const alt =
  "InfraSingularity Live Status — validator uptime, block cadence, RPC latency";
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
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(111,224,166,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(111,224,166,0.04) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            display: "flex",
          }}
        />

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
            <div style={{ width: 16, height: 16, borderRadius: 999, background: "#C9A86A", display: "flex" }} />
            <span style={{ color: "#F4F1EA", fontFamily: "Georgia, serif", textTransform: "none", fontSize: 22 }}>
              InfraSingularity
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 10, height: 10, borderRadius: 999, background: "#6FE0A6", display: "flex" }} />
            <span style={{ color: "#6FE0A6" }}>Live · public</span>
          </div>
        </div>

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
          <span>The operations desk,</span>
          <span style={{ color: "#6FE0A6" }}>open to the public.</span>
        </div>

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
              <span>Networks</span>
              <span style={{ color: "#F4F1EA", fontSize: 32, letterSpacing: 0, fontFamily: "Georgia, serif", textTransform: "none" }}>52 / 52</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span>Validators</span>
              <span style={{ color: "#F4F1EA", fontSize: 32, letterSpacing: 0, fontFamily: "Georgia, serif", textTransform: "none" }}>1,284</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <span>Regions</span>
              <span style={{ color: "#F4F1EA", fontSize: 32, letterSpacing: 0, fontFamily: "Georgia, serif", textTransform: "none" }}>12</span>
            </div>
          </div>
          <span>infrasingularity.com/status</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
