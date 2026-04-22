import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          background: "rgba(7,8,11,1)",
        }}
      >
        {/* Outer ring */}
        <div
          style={{
            position: "absolute",
            width: 28,
            height: 28,
            borderRadius: "50%",
            background: "rgba(110,231,255,0.25)",
            display: "flex",
          }}
        />
        {/* Mid ring */}
        <div
          style={{
            position: "absolute",
            width: 20,
            height: 20,
            borderRadius: "50%",
            background: "rgba(110,231,255,0.85)",
            display: "flex",
          }}
        />
        {/* Center dot */}
        <div
          style={{
            position: "absolute",
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "#07080B",
            display: "flex",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
