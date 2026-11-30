import type { ChartBlock } from "@/content/types";
import { RichText } from "../RichText";

const W = 640;
const PRICE_H = 240;
const VOL_H = 70;
const GAP = 14;
const LEFT = 8;
const RIGHT = 52;
const TOP = 24;

/** 移動平均線の色（1本目・2本目…） */
const MA_STYLES = ["stroke-amber", "stroke-ink"];
const MA_TEXT = ["fill-amber", "fill-ink"];

function movingAverage(values: number[], period: number) {
  return values.map((_, i) => {
    if (i < period - 1) return null;
    let sum = 0;
    for (let k = i - period + 1; k <= i; k++) sum += values[k];
    return sum / period;
  });
}

/** 架空データのローソク足チャート（移動平均線・出来高つき） */
export function CandleChart({ block }: { block: ChartBlock }) {
  const { candles, movingAverages = [], showVolume = false, markers = [] } = block;
  const closes = candles.map((c) => c.c);
  const mas = movingAverages.map((p) => movingAverage(closes, p));

  const highs = candles.map((c) => c.h);
  const lows = candles.map((c) => c.l);
  const maxP = Math.max(...highs);
  const minP = Math.min(...lows);
  const pad = (maxP - minP) * 0.08;
  const top = maxP + pad;
  const bottom = minP - pad;

  const plotW = W - LEFT - RIGHT;
  const step = plotW / candles.length;
  const bodyW = Math.max(2, step * 0.6);
  const x = (i: number) => LEFT + step * i + step / 2;
  const y = (p: number) => TOP + ((top - p) / (top - bottom)) * PRICE_H;

  const H = TOP + PRICE_H + (showVolume ? GAP + VOL_H : 0) + 8;
  const volTop = TOP + PRICE_H + GAP;
  const maxV = Math.max(...candles.map((c) => c.v));

  // 価格の目盛り（4本）
  const ticks = Array.from({ length: 4 }, (_, i) => bottom + ((top - bottom) * (i + 0.5)) / 4);

  // ゴールデンクロス／デッドクロスの位置
  const crosses: { index: number; label: string }[] = [];
  if (block.markCrosses && mas.length >= 2) {
    const [short, long] = mas;
    for (let i = 1; i < candles.length; i++) {
      const a0 = short[i - 1], b0 = long[i - 1], a1 = short[i], b1 = long[i];
      if (a0 == null || b0 == null || a1 == null || b1 == null) continue;
      if (a0 <= b0 && a1 > b1) crosses.push({ index: i, label: "GC" });
      if (a0 >= b0 && a1 < b1) crosses.push({ index: i, label: "DC" });
    }
  }

  return (
    <figure className="overflow-hidden rounded-lg border border-line bg-panel">
      <figcaption className="border-b border-line bg-panel-2 px-4 py-2 font-dot text-sm text-amber">
        {block.caption}
      </figcaption>

      <div className="px-2 pt-2">
        {movingAverages.length > 0 && (
          <div className="flex flex-wrap gap-4 px-2 text-xs">
            {movingAverages.map((p, i) => (
              <span key={p} className="flex items-center gap-1.5">
                <svg width="18" height="6" aria-hidden="true">
                  <line x1="0" y1="3" x2="18" y2="3" strokeWidth="3" className={MA_STYLES[i % 2]} />
                </svg>
                {p}日移動平均線
              </span>
            ))}
          </div>
        )}

        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full"
          role="img"
          aria-label={`${block.caption}（架空のデータ）`}
        >
          {/* 目盛り線 */}
          {ticks.map((t) => (
            <g key={t}>
              <line x1={LEFT} x2={W - RIGHT} y1={y(t)} y2={y(t)} className="stroke-line" strokeDasharray="3 4" />
              <text x={W - RIGHT + 6} y={y(t) + 4} className="fill-muted font-mono" fontSize="11">
                {Math.round(t).toLocaleString("ja-JP")}
              </text>
            </g>
          ))}

          {/* ローソク足 */}
          {candles.map((c, i) => {
            const up = c.c >= c.o;
            const color = up ? "fill-up stroke-up" : "fill-down stroke-down";
            const bodyTop = y(Math.max(c.o, c.c));
            const bodyH = Math.max(1, Math.abs(y(c.o) - y(c.c)));
            return (
              <g key={i} className={color}>
                <line x1={x(i)} x2={x(i)} y1={y(c.h)} y2={y(c.l)} strokeWidth="1.2" />
                <rect x={x(i) - bodyW / 2} y={bodyTop} width={bodyW} height={bodyH} />
              </g>
            );
          })}

          {/* 移動平均線 */}
          {mas.map((ma, k) => {
            const points = ma
              .map((v, i) => (v == null ? null : `${x(i).toFixed(1)},${y(v).toFixed(1)}`))
              .filter(Boolean)
              .join(" ");
            return (
              <polyline
                key={k}
                points={points}
                fill="none"
                strokeWidth="2.2"
                strokeLinejoin="round"
                className={MA_STYLES[k % 2]}
              />
            );
          })}

          {/* 印（GC/DC と、記事ごとの印） */}
          {[...crosses, ...markers].map((m) => (
            <g key={`${m.index}-${m.label}`}>
              <line
                x1={x(m.index)}
                x2={x(m.index)}
                y1={TOP - 6}
                y2={TOP + PRICE_H}
                className="stroke-muted"
                strokeDasharray="2 3"
              />
              <text
                x={x(m.index)}
                y={TOP - 10}
                textAnchor="middle"
                fontSize="12"
                className={`font-dot ${m.label === "GC" ? MA_TEXT[0] : m.label === "DC" ? "fill-down" : "fill-ink"}`}
              >
                {m.label}
              </text>
            </g>
          ))}

          {/* 出来高 */}
          {showVolume && (
            <g>
              <text x={W - RIGHT + 6} y={volTop + 10} className="fill-muted" fontSize="11">
                出来高
              </text>
              {candles.map((c, i) => {
                const h = (c.v / maxV) * VOL_H;
                return (
                  <rect
                    key={i}
                    x={x(i) - bodyW / 2}
                    y={volTop + VOL_H - h}
                    width={bodyW}
                    height={h}
                    className={c.c >= c.o ? "fill-up/60" : "fill-down/60"}
                  />
                );
              })}
              <line x1={LEFT} x2={W - RIGHT} y1={volTop + VOL_H} y2={volTop + VOL_H} className="stroke-line" />
            </g>
          )}
        </svg>
      </div>

      <p className="border-t border-line px-4 py-2 text-xs leading-relaxed text-muted">
        {block.note && (
          <span className="mb-1 block text-sm text-ink">
            <RichText text={block.note} lines />
          </span>
        )}
        ※ 説明のための架空のデータです。
      </p>
    </figure>
  );
}
