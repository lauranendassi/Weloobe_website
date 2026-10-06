import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const dynamic = "force-static";
export const alt = `${site.name} : ${site.slogan}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const satoshi = await readFile(join(process.cwd(), "assets/og/Satoshi-Bold.ttf"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#1B5E3B",
          padding: "72px 80px",
          fontFamily: "Satoshi",
          color: "#F3F1EC",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="84" height="94" viewBox="0 0 32 36">
            <g stroke="#F3F1EC" strokeWidth="2.2" strokeLinecap="round">
              <line x1="16" y1="17" x2="6" y2="7" />
              <line x1="16" y1="17" x2="27" y2="9" />
              <line x1="16" y1="17" x2="13" y2="29" />
            </g>
            <circle cx="6" cy="7" r="3" fill="#F3F1EC" />
            <circle cx="27" cy="9" r="3" fill="#F3F1EC" />
            <circle cx="13" cy="29" r="3" fill="#F3F1EC" />
            <circle cx="16" cy="17" r="5.5" fill="#D4A84B" />
          </svg>
          <div style={{ display: "flex", fontSize: 64 }}>
            <span>WELOOBE</span>
            <span style={{ color: "#D4A84B" }}>AI</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 60, lineHeight: 1.1, maxWidth: 980, letterSpacing: -1 }}>{site.slogan}</div>
          <div style={{ marginTop: 32, width: 80, height: 5, borderRadius: 4, background: "#D4A84B" }} />
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Satoshi", data: satoshi, weight: 700, style: "normal" }] },
  );
}
