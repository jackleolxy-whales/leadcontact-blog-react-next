import { ImageResponse } from "next/og";
import { getPostBySlug } from "@/lib/posts";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  const title = post?.title || "LeadContact Blog";
  const desc = post?.description || "Global SEO, growth, and engineering insights";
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
        <div style={{ fontSize: 52, fontWeight: 700, color: "#111" }}>{title}</div>
        <div style={{ marginTop: 16, fontSize: 26, color: "#555" }}>{desc}</div>
      </div>
    )
  );
}
