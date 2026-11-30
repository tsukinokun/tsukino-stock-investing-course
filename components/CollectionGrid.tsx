"use client";

import Link from "next/link";
import { lessons } from "@/content/lessons";
import { useProgress } from "./ProgressProvider";
import { StockCertificate } from "./StockCertificate";

export function CollectionGrid() {
  const { progress, ready } = useProgress();
  const owned = lessons.filter((lesson) => progress.passed[lesson.slug]).length;

  return (
    <div className="space-y-6">
      <p className="font-dot text-lg">
        集めた株券：
        <span className="text-amber led">{ready ? owned : "-"}</span>
        <span className="text-muted"> / {lessons.length}</span>
      </p>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {lessons.map((lesson) => {
          const record = progress.passed[lesson.slug];
          return (
            <li key={lesson.slug} className="space-y-2">
              <StockCertificate
                certificate={lesson.certificate}
                locked={!record}
                issuedAt={record?.passedAt}
              />
              <div className="text-sm">
                <Link href={`/lessons/${lesson.slug}`} className="text-muted hover:text-ink">
                  第{lesson.chapter}章-{lesson.number}「{lesson.title}」
                </Link>
                {record && <p className="mt-1 text-xs text-ink/80">{lesson.certificate.flavor}</p>}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
