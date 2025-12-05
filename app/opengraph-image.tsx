import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          background: "#fff",
          padding: 64,
        }}
      >
        <div style={{ fontSize: 56, fontWeight: 700, color: "#111" }}>LeadContact Blog</div>
        <div style={{ marginTop: 16, fontSize: 28, color: "#555" }}>
          Global SEO, growth, and engineering insights
        </div>
      </div>
    )
  );
}
