import type { FigureBlock as FigureBlockData } from "@/content/types";
import { RichText } from "../RichText";
import { TsukinoAvatar } from "../TsukinoAvatar";
import { Bars, LineChart, OrderBook, PerStack, Waterfall } from "./charts";
import { BalanceSheet, Fund, Fx, NisaFrames, OrderFlow, RightsTimeline, SupplyDemand } from "./diagrams";

/** 図解ブロック：見出し・図・補足・つきの。のワンポイント */
export function FigureBlock({ block }: { block: FigureBlockData }) {
  // 読み上げ用の説明（見出し・補足・ポイントを文としてつなぐ）
  const label = [block.caption, block.note, block.point]
    .filter(Boolean)
    .map((s) => (/[。！？]$/.test(s!) ? s : `${s}。`))
    .join("");
  return (
    <figure className="overflow-hidden rounded-lg border border-line bg-panel">
      <figcaption className="border-b border-line bg-panel-2 px-4 py-2 font-dot text-sm text-amber">
        {block.caption}
      </figcaption>
      <div className="px-1 py-4 sm:px-3">
        <FigureBody block={block} label={label} />
      </div>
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

function FigureBody({ block, label }: { block: FigureBlockData; label: string }) {
  const f = block.figure;
  switch (f.kind) {
    case "order-flow":
      return <OrderFlow label={label} />;
    case "bars":
      return <Bars label={label} {...f} />;
    case "rights-timeline":
      return <RightsTimeline label={label} />;
    case "supply-demand":
      return <SupplyDemand label={label} />;
    case "nisa-frames":
      return <NisaFrames label={label} />;
    case "order-book":
      return <OrderBook label={label} {...f} />;
    case "waterfall":
      return <Waterfall label={label} {...f} />;
    case "balance-sheet":
      return <BalanceSheet label={label} />;
    case "per-stack":
      return <PerStack label={label} {...f} />;
    case "fx":
      return <Fx label={label} from={f.from} to={f.to} />;
    case "line":
      return <LineChart label={label} {...f} />;
    case "fund":
      return <Fund label={label} />;
  }
}
