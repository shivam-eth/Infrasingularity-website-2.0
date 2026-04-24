import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "InfraSingularity 2025 Annual Operations Report";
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
              "linear-gradient(rgba(201,168,106,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,106,0.04) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            display: "flex",
          }}
        />

        {/* Top */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "ui-monospace, monospace", fontSize: 14, letterSpacing: "0.22em", textTransform: "uppercase", color: "#6F6A5F", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 14, height: 14, borderRadius: 999, background: "#C9A86A", display: "flex" }} />
            <span style={{ color: "#F4F1EA", fontFamily: "Georgia, serif", textTransform: "none", fontSize: 20 }}>InfraSingularity</span>
          </div>
          <span>Annual Operations Report</span>
        </div>

        {/* Year — oversized */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16, position: "relative" }}>
          <div style={{ width: 40, height: 1, background: "#C9A86A" }} />
          <div style={{ fontSize: 140, lineHeight: 0.9, fontWeight: 300, letterSpacing: "-0.03em", fontStyle: "italic", color: "#F4F1EA" }}>
            2025
          </div>
          <div style={{ fontSize: 28, color: "#B8B4AA", fontStyle: "italic", marginTop: 8 }}>
            52 networks. 0 slashing. 99.99% uptime.
          </div>
        </div>

        {/* Bottom */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderTop: "1px solid #1a1c22", paddingTop: 28, fontFamily: "ui-monospace, monospace", fontSize: 13, color: "#6F6A5F", letterSpacing: "0.18em", textTransform: "uppercase", position: "relative" }}>
          <div style={{ display: "flex", gap: 48 }}>
            {[["Validators", "1,284"], ["RPC p50", "37ms"], ["Regions", "12"], ["SOC 2", "Type II"]].map(([label, value]) => (
              <div key={label} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span>{label}</span>
                <span style={{ color: "#C9A86A", fontSize: 22, letterSpacing: 0, fontFamily: "Georgia, serif", textTransform: "none" }}>{value}</span>
              </div>
            ))}
          </div>
          <span>infrasingularity.com/report/2025</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
