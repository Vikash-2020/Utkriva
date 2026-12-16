import { ImageResponse } from "next/og";
import { brandColors, LETTERS_PATH, MARK_PATH, WORDMARK_VIEWBOX } from "@/lib/brand";

export const alt = "Utkriva: your idea, built to run.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f4ede1", padding: 72, flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex" }}>
          <svg width="243" height="77" viewBox={WORDMARK_VIEWBOX}>
            <path d={MARK_PATH} fill={brandColors.terracotta} />
            <path d={LETTERS_PATH} fill="#1e2529" />
          </svg>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 700, color: "#1e2529", letterSpacing: -6, lineHeight: 0.95 }}>Your idea,</div>
          <div style={{ display: "flex", fontSize: 112, fontWeight: 700, color: "#1e2529", letterSpacing: -6, lineHeight: 0.95 }}>
            <span style={{ color: "#c67139", fontStyle: "italic", marginRight: 28 }}>built</span> to run.
          </div>
        </div>
        <div style={{ fontSize: 28, color: "#4a5257" }}>Android apps · Websites · Custom software · AI, for startups</div>
      </div>
    ),
    size,
  );
}
