import type { StatementBlock, StatementRow } from "@/content/types";
import { RichText } from "../RichText";
import { TsukinoAvatar } from "../TsukinoAvatar";

const INDENT = ["pl-0", "pl-4", "pl-8"];

/** 本物の決算書と同じ並びで、架空の会社の決算書を見せる */
export function Statement({ block }: { block: StatementBlock }) {
  return (
    <figure className="overflow-hidden rounded-lg border border-line bg-panel">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line bg-panel-2 px-4 py-2">
        <span className="font-dot text-sm text-amber">{block.title}</span>
        <span className="font-mono text-xs text-muted">（単位：{block.unit}）</span>
      </figcaption>

      <div className={`grid gap-4 p-3 sm:p-4 ${block.columns.length > 1 ? "sm:grid-cols-2" : ""}`}>
        {block.columns.map((rows, i) => (
          // 本物の貸借対照表のように、左右の最後の合計行を下端にそろえる
          <div key={i} role="table" className="flex flex-col text-sm">
            {rows.map((row, k) => (
              <Row key={k} row={row} last={k === rows.length - 1} />
            ))}
          </div>
        ))}
      </div>

      {block.glossary && (
        <dl className="grid gap-x-4 gap-y-1.5 border-t border-line px-4 py-3 text-xs leading-relaxed sm:grid-cols-[auto_1fr]">
          {block.glossary.map((g) => (
            <div key={g.term} className="contents">
              <dt className="font-bold text-amber">{g.term}</dt>
              <dd className="mb-1 text-ink/90 sm:mb-0">
                <RichText text={g.text} />
              </dd>
            </div>
          ))}
        </dl>
      )}

      {block.note && (
        <p className="border-t border-line px-4 py-2 text-xs leading-relaxed text-muted">
          <RichText text={block.note} lines />
        </p>
      )}

      {block.point && (
        <div className="flex items-start gap-3 border-t border-line bg-panel-2/50 px-4 py-3">
          <TsukinoAvatar size={40} />
          <p className="min-w-0 flex-1 rounded-lg rounded-tl-none border border-amber/40 bg-amber/5 px-3 py-2 text-sm leading-relaxed">
            <span className="mr-1 font-dot text-xs text-amber">ここがポイント</span>
            <RichText text={block.point} />
          </p>
        </div>
      )}
    </figure>
  );
}

function Row({ row, last }: { row: StatementRow; last: boolean }) {
  const indent = INDENT[row.level ?? 0];
  if (row.kind === "section") {
    return (
      <div role="row" className={`pt-3 pb-1 font-dot text-muted first:pt-0 ${indent}`}>
        <span role="rowheader">{row.label}</span>
      </div>
    );
  }
  const style =
    row.kind === "total"
      ? "border-t-4 border-double border-amber/60 font-bold text-amber"
      : row.kind === "subtotal"
        ? "border-t border-line font-bold"
        : "";
  return (
    <div role="row" className={`flex items-baseline justify-between gap-2 py-1 ${style} ${last ? "mt-auto" : ""}`}>
      <span role="cell" className={indent}>
        {row.label}
      </span>
      <span role="cell" className="font-mono whitespace-nowrap">
        {row.value?.toLocaleString("ja-JP")}
      </span>
    </div>
  );
}
