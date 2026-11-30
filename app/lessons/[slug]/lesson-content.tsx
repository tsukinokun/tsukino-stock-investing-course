import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonBody } from "@/components/LessonBody";
import { Quiz } from "@/components/Quiz";
import { chapters } from "@/content/chapters";
import { getLesson, neighbors } from "@/content/lessons";
import { SITE_NAME, SITE_URL, jsonLd } from "@/lib/site";

/** URL の slug に対応する記事本体。page.tsx の Suspense の中で描画される。 */
export async function LessonContent({ params }: Pick<PageProps<"/lessons/[slug]">, "params">) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();

  const chapter = chapters.find((c) => c.number === lesson.chapter);
  const { prev, next } = neighbors(slug);
  const url = `${SITE_URL}/lessons/${lesson.slug}`;

  // 検索エンジン向けの構造化データ（記事とパンくずリスト）
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: lesson.title,
      description: lesson.summary,
      url,
      image: `${url}/opengraph-image`,
      inLanguage: "ja",
      author: { "@type": "Person", name: "つきの。" },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      isPartOf: { "@type": "Course", name: SITE_NAME, url: SITE_URL },
      educationalLevel: "初心者",
      keywords: [chapter?.title, lesson.title, "株式投資", "初心者"].filter(Boolean).join(","),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "講座一覧", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: `第${lesson.chapter}章 ${chapter?.title ?? ""}` },
        { "@type": "ListItem", position: 3, name: lesson.title, item: url },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
      <nav aria-label="パンくずリスト" className="mb-6 text-sm text-muted">
        <Link href="/" className="hover:text-ink">
          講座一覧
        </Link>
        <span className="mx-2">›</span>
        第{lesson.chapter}章 {chapter?.title}
      </nav>

      <header className="mb-8 rounded-xl border border-line bg-panel p-5">
        <p className="font-mono text-xs tracking-widest text-amber">
          CHAPTER {lesson.chapter} / LESSON {String(lesson.number).padStart(2, "0")}
        </p>
        <h1 className="mt-2 flex items-center gap-3 font-dot text-3xl">
          <span aria-hidden="true">{lesson.certificate.emoji}</span>
          {lesson.title}
        </h1>
        <p className="mt-2 text-muted">{lesson.summary}</p>
        <a
          href="#quiz"
          className="mt-4 inline-block rounded border border-amber/50 px-3 py-1 text-xs text-amber hover:bg-amber/10"
        >
          確認テストへ移動 ↓
        </a>
      </header>

      <LessonBody blocks={lesson.blocks} />

      <div className="mt-12">
        <Quiz
          slug={lesson.slug}
          questions={lesson.quiz}
          certificate={lesson.certificate}
          next={next ? { slug: next.slug, title: next.title } : undefined}
        />
      </div>

      <nav className="mt-10 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link
            href={`/lessons/${prev.slug}`}
            className="rounded-lg border border-line px-4 py-3 hover:bg-panel-2"
          >
            <span className="block text-xs text-muted">◀ 前の記事</span>
            {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/lessons/${next.slug}`}
            className="rounded-lg border border-line px-4 py-3 text-right hover:bg-panel-2"
          >
            <span className="block text-xs text-muted">次の記事 ▶</span>
            {next.title}
          </Link>
        )}
      </nav>

      <p className="mt-8 text-xs leading-relaxed text-muted">
        ※ この記事は株式の仕組みを学ぶための教育コンテンツで、投資助言ではありません。
      </p>
    </>
  );
}
