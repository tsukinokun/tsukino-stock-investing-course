import Image from "next/image";
import Link from "next/link";
import { LessonStatus, ProgressBoard } from "@/components/ProgressBadges";
import { RichText } from "@/components/RichText";
import { TsukinoAvatar } from "@/components/TsukinoAvatar";
import { chapters } from "@/content/chapters";
import { lessons, lessonsInChapter } from "@/content/lessons";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, jsonLd } from "@/lib/site";

// 検索エンジン向けの構造化データ（サイトと講座の全体像）
const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "ja",
    description: SITE_DESCRIPTION,
  },
  {
    "@context": "https://schema.org",
    "@type": "Course",
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    inLanguage: "ja",
    educationalLevel: "初心者",
    isAccessibleForFree: true,
    provider: { "@type": "Person", name: "つきの。" },
    hasPart: lessons.map((lesson) => ({
      "@type": "Article",
      name: lesson.title,
      description: lesson.summary,
      url: `${SITE_URL}/lessons/${lesson.slug}`,
    })),
  },
];

export default function Home() {
  const first = lessons[0];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
      {/* つきの。のあいさつ */}
      <section className="grid items-center gap-6 sm:grid-cols-[1fr_auto]">
        <div className="space-y-5">
          <p className="font-mono text-xs tracking-[0.3em] text-up led">● MARKET OPEN</p>
          <h1 className="font-dot text-3xl leading-snug sm:text-4xl">
            つきの。先生と学ぶ
            <br />
            <span className="text-amber led">初めての株式講座</span>
          </h1>
          <div className="flex items-start gap-3">
            {/* スマホでは全身イラストのかわりに顔アイコンを出す */}
            <div className="sm:hidden">
              <TsukinoAvatar size={64} />
            </div>
            <div className="min-w-0 flex-1 rounded-xl border border-line bg-panel-2 px-5 py-4 leading-relaxed">
              <p className="mb-1 font-dot text-xs text-amber">つきの。</p>
              <p>
                <RichText
                  lines
                  text="ようこそ！ここは、株のことをゼロから学べる取引所です。記事を読んで、最後の確認テストに合格すると、その会社の**株券カード**がもらえます。全部集めてみてくださいね！"
                />
              </p>
            </div>
          </div>
          <ProgressBoard total={lessons.length} />
          <Link
            href={`/lessons/${first.slug}`}
            className="inline-flex items-center gap-2 rounded-lg bg-amber px-6 py-3 font-dot text-lg text-on-accent transition hover:brightness-110"
          >
            第1回から始める ▶
          </Link>
        </div>
        <Image
          src="/images/tsukino.webp"
          alt="スーツ姿のつきの。先生"
          width={544}
          height={1508}
          priority
          className="pixelated mx-auto hidden h-96 w-auto sm:block"
        />
      </section>

      {/* 講座一覧（取引所の銘柄一覧風） */}
      <section className="mt-14 space-y-8">
        <h2 className="flex items-center gap-2 font-dot text-2xl">
          <span className="text-up led">■</span>講座一覧
        </h2>

        {chapters.map((chapter) => {
          const items = lessonsInChapter(chapter.number);
          const open = items.length > 0;
          return (
            <div key={chapter.number} className="overflow-hidden rounded-xl border border-line bg-panel">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line bg-inset px-5 py-3">
                <h3 className="font-dot text-lg">
                  <span className="mr-2 font-mono text-sm text-amber">第{chapter.number}章</span>
                  {chapter.title}
                </h3>
                {!open && (
                  <span className="font-dot text-xs text-muted">
                    近日上場予定<span className="animate-blink">_</span>
                  </span>
                )}
              </div>
              <p className="px-5 pt-3 text-sm text-muted">{chapter.description}</p>

              {open ? (
                <ul className="divide-y divide-line/60 pt-2">
                  {items.map((lesson) => (
                    <li key={lesson.slug}>
                      <Link
                        href={`/lessons/${lesson.slug}`}
                        className="flex items-center gap-4 px-5 py-3 transition hover:bg-panel-2"
                      >
                        <span className="font-mono text-sm text-amber">
                          {String(lesson.number).padStart(2, "0")}
                        </span>
                        <span className="text-2xl" aria-hidden="true">
                          {lesson.certificate.emoji}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-bold">{lesson.title}</span>
                          <span className="block truncate text-sm text-muted">{lesson.summary}</span>
                        </span>
                        <LessonStatus slug={lesson.slug} />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="flex flex-wrap gap-2 px-5 pt-3 pb-4">
                  {chapter.topics?.map((topic) => (
                    <li
                      key={topic}
                      className="rounded border border-line/70 px-2 py-1 text-xs text-muted"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
