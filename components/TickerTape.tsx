import { tickerItems } from "@/content/ticker";

/** 取引所の上部に流れる電光掲示板。並びを2回描いて、途切れずにループさせる。 */
export function TickerTape() {
  const row = tickerItems.map((item) => {
    const up = item.change >= 0;
    return (
      <span key={item.label} className="flex shrink-0 items-center gap-2 px-5">
        <span className="text-ink">{item.label}</span>
        <span className="font-mono text-amber">{item.price.toLocaleString("ja-JP")}</span>
        <span className={`font-mono ${up ? "text-up" : "text-down"}`}>
          {up ? "▲" : "▼"}
          {Math.abs(item.change).toFixed(1)}%
        </span>
      </span>
    );
  });

  return (
    <div
      className="overflow-hidden border-t border-line bg-inset py-1.5 font-dot text-xs led"
      aria-hidden="true"
    >
      <div className="flex w-max animate-ticker">
        {row}
        {row}
      </div>
    </div>
  );
}
