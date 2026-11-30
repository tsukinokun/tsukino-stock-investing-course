/** 陽線と陰線の各部（始値・終値・高値・安値・ヒゲ）を説明する図 */
export function CandleAnatomy() {
  return (
    <figure className="overflow-hidden rounded-lg border border-line bg-panel">
      <figcaption className="border-b border-line bg-panel-2 px-4 py-2 font-dot text-sm text-amber">
        ローソク足の見かた
      </figcaption>
      <svg
        viewBox="0 0 560 280"
        className="h-auto w-full"
        role="img"
        aria-label="陽線は始値より終値が高く、陰線は始値より終値が安い。上下の線をヒゲと呼び、上ヒゲの先が高値、下ヒゲの先が安値。"
      >
        <Candle
          cx={140}
          title="陽線（値上がり）"
          color="up"
          // 上から：高値・終値・始値・安値
          labels={["高値", "終値", "始値", "安値"]}
        />
        <Candle cx={420} title="陰線（値下がり）" color="down" labels={["高値", "始値", "終値", "安値"]} />
      </svg>
      <p className="border-t border-line px-4 py-2 text-xs leading-relaxed text-muted">
        色はアプリによって違います。このサイトでは、値上がりを緑、値下がりを赤で表しています。
      </p>
    </figure>
  );
}

function Candle({
  cx,
  title,
  color,
  labels,
}: {
  cx: number;
  title: string;
  color: "up" | "down";
  labels: [string, string, string, string];
}) {
  const [high, bodyTop, bodyBottom, low] = [50, 95, 195, 240];
  const fill = color === "up" ? "fill-up stroke-up" : "fill-down stroke-down";
  const rows: [number, string][] = [
    [high, labels[0]],
    [bodyTop, labels[1]],
    [bodyBottom, labels[2]],
    [low, labels[3]],
  ];
  return (
    <g>
      <text x={cx} y={24} textAnchor="middle" fontSize="15" className="fill-ink font-dot">
        {title}
      </text>
      <g className={fill}>
        <line x1={cx} x2={cx} y1={high} y2={low} strokeWidth="3" />
        <rect x={cx - 26} y={bodyTop} width={52} height={bodyBottom - bodyTop} rx="2" />
      </g>
      {rows.map(([yy, label]) => (
        <g key={label}>
          <line x1={cx + 30} x2={cx + 70} y1={yy} y2={yy} className="stroke-muted" strokeDasharray="3 3" />
          <text x={cx + 76} y={yy + 5} fontSize="14" className="fill-ink">
            {label}
          </text>
        </g>
      ))}
      <text x={cx - 40} y={(high + bodyTop) / 2 + 5} textAnchor="end" fontSize="13" className="fill-muted">
        上ヒゲ
      </text>
      <text x={cx - 40} y={(bodyTop + bodyBottom) / 2 + 5} textAnchor="end" fontSize="13" className="fill-muted">
        実体
      </text>
      <text x={cx - 40} y={(bodyBottom + low) / 2 + 5} textAnchor="end" fontSize="13" className="fill-muted">
        下ヒゲ
      </text>
    </g>
  );
}
