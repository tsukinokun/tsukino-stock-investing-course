import type { Block } from "@/content/types";
import { CandleAnatomy } from "./charts/CandleAnatomy";
import { CandleChart } from "./charts/CandleChart";
import { FigureBlock } from "./figures/FigureBlock";
import { Statement } from "./figures/Statement";
import { RichText } from "./RichText";
import { TsukinoAvatar } from "./TsukinoAvatar";

export function LessonBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((block, i) => (
        <BlockView key={i} block={block} />
      ))}
    </div>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "tsukino":
      return (
        <div className="flex items-start gap-3">
          <TsukinoAvatar />
          <div className="relative min-w-0 flex-1 rounded-xl rounded-tl-none border border-line bg-panel-2 px-4 py-3 leading-relaxed">
            <p className="mb-0.5 font-dot text-xs text-amber">つきの。</p>
            <p>
              <RichText text={block.text} lines />
            </p>
          </div>
        </div>
      );

    case "student":
      return (
        <div className="flex justify-end">
          <div className="max-w-[85%] rounded-xl rounded-tr-none border border-line/60 bg-suit/60 px-4 py-3 leading-relaxed">
            <p className="mb-0.5 font-dot text-xs text-muted">あなた</p>
            <p>
              <RichText text={block.text} lines />
            </p>
          </div>
        </div>
      );

    case "heading":
      return (
        <h2 className="mt-10 flex items-center gap-2 border-b border-line pb-2 font-dot text-xl text-ink">
          <span className="text-up led">■</span>
          {block.text}
        </h2>
      );

    case "text":
      return (
        <p className="leading-relaxed text-ink/90">
          <RichText text={block.text} lines />
        </p>
      );

    case "term":
      return (
        <div className="rounded-lg border border-amber/40 bg-amber/5 p-4">
          <p className="font-dot text-xs tracking-widest text-amber">用語</p>
          <p className="mt-1 text-lg font-bold">
            {block.term}
            {block.reading && (
              <span className="ml-2 text-sm font-normal text-muted">（{block.reading}）</span>
            )}
          </p>
          {block.fullName && (
            <p className="mt-0.5 font-mono text-xs text-muted">
              <span className="text-amber">{block.fullName}</span> の略
            </p>
          )}
          <p className="mt-1 leading-relaxed text-ink/90">
            <RichText text={block.description} lines />
          </p>
        </div>
      );

    case "table":
      return (
        <figure className="overflow-x-auto rounded-lg border border-line">
          {block.caption && (
            <figcaption className="border-b border-line bg-panel-2 px-4 py-2 font-dot text-sm text-amber">
              {block.caption}
            </figcaption>
          )}
          <table className="w-full text-sm">
            <thead className="bg-inset text-muted">
              <tr>
                {block.headers.map((h) => (
                  <th key={h} className="px-4 py-2 text-left font-normal whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-t border-line/60">
                  {row.map((cell, c) => (
                    <td key={c} className="px-4 py-2 align-top">
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </figure>
      );

    case "list":
      return (
        <ul className="space-y-2 pl-1">
          {block.items.map((item) => (
            <li key={item} className="flex gap-2 leading-relaxed">
              <span className="text-amber">▸</span>
              <span>
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ul>
      );

    case "summary":
      return (
        <section className="mt-10 rounded-lg border border-up/40 bg-up/5 p-5">
          <h2 className="font-dot text-lg text-up led">今日のまとめ</h2>
          <ul className="mt-3 space-y-2">
            {block.items.map((item) => (
              <li key={item} className="flex gap-2 leading-relaxed">
                <span className="text-up">✓</span>
                <span>
                  <RichText text={item} />
                </span>
              </li>
            ))}
          </ul>
        </section>
      );

    case "candle-anatomy":
      return <CandleAnatomy />;

    case "chart":
      return <CandleChart block={block} />;

    case "figure":
      return <FigureBlock block={block} />;

    case "statement":
      return <Statement block={block} />;
  }
}
