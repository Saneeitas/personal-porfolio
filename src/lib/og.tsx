import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

// Saneeitas wordmark (white), inlined so the card renders without a network fetch.
const wordmark = `data:image/png;base64,${fs
  .readFileSync(path.join(process.cwd(), "public", "brand", "saneeitas-wordmark-white.png"))
  .toString("base64")}`;

/** Shared Open Graph card used by the home page, posts and case studies. Monochrome, per the brand guide. */
export function ogImage({ title, eyebrow }: { title: string; eyebrow?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0a0a0a",
          backgroundImage: "radial-gradient(70% 70% at 80% 0%, rgba(255,255,255,0.10), transparent 70%)",
          color: "#f2f1ed",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={wordmark} width={232} height={35} alt="" />
          <span style={{ fontSize: 24, color: "#a3a29d" }}>{eyebrow ?? site.focus.join("  ·  ")}</span>
        </div>
        <div style={{ display: "flex", fontSize: title.length > 60 ? 56 : 68, fontWeight: 600, letterSpacing: -2, lineHeight: 1.1 }}>
          {title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#a3a29d" }}>
          <span style={{ color: "#f2f1ed" }}>{site.name}</span>
          <span>{site.url.replace("https://", "")}</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
