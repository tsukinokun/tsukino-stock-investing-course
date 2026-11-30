import { ImageResponse } from "next/og";
import { lessons } from "@/content/lessons";
import { OG_COLORS, OG_SIZE, OgFrame, getOgFonts } from "@/lib/og";
import { SITE_NAME } from "@/lib/site";

export const alt = `${SITE_NAME}｜つきの。先生と学ぶ初めての株式講座`;
export const size = OG_SIZE;
export const contentType = "image/png";

/** サイト全体のSNS共有画像 */
export default async function Image() {
  return new ImageResponse(
    (
      <OgFrame>
        <div style={{ display: "flex", fontSize: 34, color: OG_COLORS.muted }}>つきの。先生と学ぶ</div>
        <div style={{ display: "flex", fontSize: 84, color: OG_COLORS.amber, marginTop: 12 }}>
          {SITE_NAME}
        </div>
        <div style={{ display: "flex", fontSize: 38, marginTop: 20 }}>株式の基本を一歩ずつ</div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginTop: 40,
            fontSize: 26,
            lineHeight: 1,
            color: OG_COLORS.ink,
          }}
        >
          {[`全6章・${lessons.length}記事`, "会話形式で学ぶ", "合格すると株券カード"].map((chip) => (
            <span
              key={chip}
              style={{
                display: "flex",
                padding: "12px 18px",
                border: `2px solid ${OG_COLORS.line}`,
                borderRadius: 8,
              }}
            >
              {chip}
            </span>
          ))}
        </div>
      </OgFrame>
    ),
    { ...size, fonts: await getOgFonts() },
  );
}
