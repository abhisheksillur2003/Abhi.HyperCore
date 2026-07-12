import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.brand} — ${site.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#05060a",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -140,
            right: -120,
            width: 560,
            height: 560,
            borderRadius: 560,
            background: "radial-gradient(circle at center, rgba(79,140,255,0.4), transparent 60%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -180,
            left: -120,
            width: 520,
            height: 520,
            borderRadius: 520,
            background: "radial-gradient(circle at center, rgba(139,92,246,0.32), transparent 60%)",
            display: "flex",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26 }}>
          <div style={{ color: "#f7f8fa", fontWeight: 700 }}>{site.brandParts.mark}</div>
          <div style={{ color: "#6b7280" }}>.</div>
          <div style={{ color: "#8b5cf6", fontWeight: 700 }}>{site.brandParts.core}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              color: "#38bdf8",
              fontFamily: "monospace",
              letterSpacing: 2,
            }}
          >
            {site.roles.join("  ·  ")}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 68,
              lineHeight: 1.05,
              color: "#f7f8fa",
              fontWeight: 700,
              maxWidth: 900,
            }}
          >
            {site.tagline}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 24, color: "#9aa2b1" }}>{site.url.replace("https://", "")}</div>
      </div>
    ),
    { ...size },
  );
}
