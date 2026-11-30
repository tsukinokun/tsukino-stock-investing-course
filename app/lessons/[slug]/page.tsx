import type { Metadata } from "next";
import { Suspense } from "react";
import { chapters } from "@/content/chapters";
import { getLesson, lessons } from "@/content/lessons";
import { baseOpenGraph } from "@/lib/site";
import { LessonContent } from "./lesson-content";

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata(props: PageProps<"/lessons/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const lesson = getLesson(slug);
  if (!lesson) return {};

  const chapter = chapters.find((c) => c.number === lesson.chapter);
  const title = `${lesson.title}（第${lesson.chapter}章 ${chapter?.title ?? ""}）`;
  const description = `${lesson.summary}つきの。先生との会話形式で、初心者にも分かりやすく解説します。確認テストに合格すると株券カードがもらえます。`;
  const url = `/lessons/${lesson.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { ...baseOpenGraph, type: "article", url, title: lesson.title, description },
    twitter: { card: "summary_large_image", title: lesson.title, description },
  };
}

export default function LessonPage({ params }: PageProps<"/lessons/[slug]">) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <Suspense fallback={<LessonSkeleton />}>
        <LessonContent params={params} />
      </Suspense>
    </article>
  );
}

function LessonSkeleton() {
  return (
    <div className="animate-pulse space-y-4" aria-label="読み込み中">
      <div className="h-4 w-40 rounded bg-panel-2" />
      <div className="h-36 rounded-xl border border-line bg-panel" />
      <div className="h-20 rounded-xl bg-panel-2" />
      <div className="h-20 rounded-xl bg-panel-2" />
    </div>
  );
}
