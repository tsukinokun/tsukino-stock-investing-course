import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { chapters } from "@/content/chapters";
import { getLesson, lessons } from "@/content/lessons";
import { OG_COLORS, OG_SIZE, OgFrame, getOgFonts } from "@/lib/og";
import { SITE_NAME } from "@/lib/site";

export const alt = `${SITE_NAME}の記事`;
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

/** 記事ごとのSNS共有画像（章・記事名・ひとこと） */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();
  const chapter = chapters.find((c) => c.number === lesson.chapter);

  return new ImageResponse(
    (
      <OgFrame>
        <div style={{ display: "flex", fontSize: 28, color: OG_COLORS.amber, letterSpacing: 2 }}>
          {`第${lesson.chapter}章 ${chapter?.title ?? ""} ｜ LESSON ${String(lesson.number).padStart(2, "0")}`}
        </div>
        <div
          style={{
            display: "flex",
            // 本文の幅（約740px）に1行で収まる大きさにする
            fontSize: Math.min(84, Math.floor(740 / lesson.title.length)),
            lineHeight: 1.25,
            marginTop: 20,
          }}
        >
          {lesson.title}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 30,
            lineHeight: 1.5,
            color: OG_COLORS.muted,
            marginTop: 24,
          }}
        >
          {lesson.summary}
        </div>
        <div style={{ display: "flex", fontSize: 28, color: OG_COLORS.amber, marginTop: 40 }}>
          {SITE_NAME}
        </div>
      </OgFrame>
    ),
    { ...size, fonts: await getOgFonts() },
  );
}
