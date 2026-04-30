import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "40px",
          background: "#07080B",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 148,
            height: 148,
            borderRadius: "50%",
            background: "rgba(143,181,198,0.20)",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 108,
            height: 108,
            borderRadius: "50%",
            background: "rgba(143,181,198,0.80)",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 54,
            height: 54,
            borderRadius: "50%",
            background: "#07080B",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
