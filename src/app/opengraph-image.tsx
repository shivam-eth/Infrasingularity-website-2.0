import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt =
  "InfraSingularity — Validator Operations & Agent-Ready Infrastructure for Web3";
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
          backgroundColor: "#07080B",
          backgroundImage: [
            "radial-gradient(circle at 18% 22%, rgba(143,181,198,0.22), transparent 55%)",
            "radial-gradient(circle at 82% 78%, rgba(158,179,191,0.22), transparent 55%)",
            "linear-gradient(180deg, #07080B 0%, #0B0D12 100%)",
          ].join(", "),
          padding: "80px",
          position: "relative",
          color: "#E9ECF2",
          fontFamily: "sans-serif",
        }}
      >
        {/* Grid pattern overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 70%)",
            display: "flex",
          }}
        />

        {/* Top row — logo + wordmark */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            position: "relative",
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "9999px",
              background: "rgba(143,181,198,0.22)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: "9999px",
                background: "rgba(143,181,198,0.85)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "9999px",
                  background: "#07080B",
                }}
              />
            </div>
          </div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 500,
              letterSpacing: "-0.01em",
            }}
          >
            InfraSingularity
          </div>
        </div>

        {/* Eyebrow */}
        <div
          style={{
            marginTop: "auto",
            fontSize: 18,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(233,236,242,0.55)",
            fontFamily: "monospace",
            display: "flex",
          }}
        >
          Validator Operations for Protocols · 50+ Mainnet Networks
        </div>

        {/* Headline */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            fontSize: 84,
            fontWeight: 500,
            letterSpacing: "-0.02em",
            lineHeight: 1.02,
            marginTop: 24,
            maxWidth: 1040,
          }}
        >
          <span style={{ color: "#F5F7FA" }}>The&nbsp;operations&nbsp;layer&nbsp;</span>
          <span
            style={{
              background: "linear-gradient(90deg, #8FB5C6 0%, #9EB3BF 100%)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Web3&nbsp;protocols
          </span>
          <span style={{ color: "#F5F7FA" }}>&nbsp;run&nbsp;on.</span>
        </div>

        {/* Sub */}
        <div
          style={{
            marginTop: 28,
            fontSize: 28,
            lineHeight: 1.35,
            color: "rgba(233,236,242,0.72)",
            maxWidth: 980,
            display: "flex",
          }}
        >
          Validator operations and RPC across 50+ mainnet networks. And the endpoints, payments, and settlement the agent economy will transact through.
        </div>

        {/* Bottom row */}
        <div
          style={{
            marginTop: 56,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
            fontSize: 20,
            color: "rgba(233,236,242,0.6)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 14px",
                border: "1px solid rgba(143,181,198,0.35)",
                borderRadius: 999,
                color: "#8FB5C6",
                fontSize: 16,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                fontFamily: "monospace",
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 999,
                  background: "#8FB5C6",
                  display: "flex",
                }}
              />
              Live · 99.99% uptime
            </span>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "8px 14px",
                border: "1px solid rgba(158,179,191,0.35)",
                borderRadius: 999,
                color: "#9EB3BF",
                fontSize: 16,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                fontFamily: "monospace",
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 999,
                  background: "#9EB3BF",
                  display: "flex",
                }}
              />
              Agentic · Private beta
            </span>
          </div>
          <div style={{ display: "flex", fontSize: 20 }}>
            infrasingularity.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
