"use client";

import { useProgress } from "./ProgressProvider";

/** 記事一覧の行に出す、合格済みかどうかの表示 */
export function LessonStatus({ slug }: { slug: string }) {
  const { progress, ready } = useProgress();
  if (!ready) return <span className="font-mono text-xs text-muted">---</span>;
  const record = progress.passed[slug];
  return record ? (
    <span className="font-dot text-xs text-up led">合格 ▲</span>
  ) : (
    <span className="font-dot text-xs text-muted">未受講</span>
  );
}

/** トップの電光掲示板に出す、学習の進み具合 */
export function ProgressBoard({ total }: { total: number }) {
  const { progress, ready } = useProgress();
  const passed = Object.keys(progress.passed).length;
  const percent = total === 0 ? 0 : Math.round((passed / total) * 100);

  return (
    <div className="grid grid-cols-3 divide-x divide-line rounded-lg border border-line bg-inset text-center">
      <Stat label="合格した記事" value={ready ? `${passed}/${total}` : "--"} />
      <Stat label="株券カード" value={ready ? `${passed}枚` : "--"} />
      <Stat label="進捗" value={ready ? `${percent}%` : "--"} up={passed > 0} />
    </div>
  );
}

function Stat({ label, value, up }: { label: string; value: string; up?: boolean }) {
  return (
    <div className="px-2 py-3">
      <p className="text-[10px] text-muted sm:text-xs">{label}</p>
      <p className={`mt-1 font-dot text-xl led sm:text-2xl ${up ? "text-up" : "text-amber"}`}>
        {value}
      </p>
    </div>
  );
}
