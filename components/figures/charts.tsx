/** 数字を比べる図（棒・板・階段・積み木・折れ線） */
import type { BarGroup, FigureSpec, Tone } from "@/content/types";
import { BAR, Box, Dashed, STROKE, Svg, T, TEXT, W } from "./parts";

type Spec<K extends FigureSpec["kind"]> = Extract<FigureSpec, { kind: K }>;

const yen = (n: number) => n.toLocaleString("ja-JP");

/** 横棒の比較。グループごとに最大値で目盛りを合わせ、負の値があれば0を中央に置く */
export function Bars({ label, groups }: { label: string } & Spec<"bars">) {
  const LABEL_X = 16;
  const BAR_X = 130;
  const BAR_W = 190;
  const TITLE_H = 24;
  const ROW_H = 28;
  // 各グループの上端の位置を順に積み上げる
  const laid: { g: BarGroup; top: number }[] = [];
  let next = 8;
  for (const g of groups) {
    laid.push({ g, top: next });
    next += (g.title ? TITLE_H : 0) + g.items.length * ROW_H + (g.refLine ? 22 : 10);
  }
  const h = next + 4;

  return (
    <Svg h={h} label={label}>
      {laid.map(({ g, top }, gi) => (
        <BarGroupView key={gi} group={g} top={top} labelX={LABEL_X} barX={BAR_X} barW={BAR_W} titleH={TITLE_H} rowH={ROW_H} />
      ))}
    </Svg>
  );
}

function BarGroupView({
  group,
  top,
  labelX,
  barX,
  barW,
  titleH,
  rowH,
}: {
  group: BarGroup;
  top: number;
  labelX: number;
  barX: number;
  barW: number;
  titleH: number;
  rowH: number;
}) {
  const diverging = group.items.some((i) => i.value < 0);
  const max = Math.max(...group.items.map((i) => Math.abs(i.value)), group.refLine?.value ?? 0);
  const zero = diverging ? barX + barW / 2 : barX;
  const span = diverging ? barW / 2 : barW;
  const scale = (v: number) => (v / max) * span;
  const rowsTop = top + (group.title ? titleH : 0);

  return (
    <g>
      {group.title && (
        <T x={labelX} y={top + 10} size={12} tone="muted" anchor="start">
          {group.title}
        </T>
      )}
      {diverging && (
        <line x1={zero} y1={rowsTop} x2={zero} y2={rowsTop + group.items.length * rowH} strokeWidth={1} className="stroke-line" />
      )}
      {group.items.map((item, i) => {
        const cy = rowsTop + i * rowH + rowH / 2;
        const len = scale(Math.abs(item.value));
        const x = item.value < 0 ? zero - len : zero;
        const tone: Tone = item.tone ?? "default";
        return (
          <g key={i}>
            <T x={labelX} y={cy} size={12} anchor="start">
              {item.label}
            </T>
            <rect x={x} y={cy - 8} width={Math.max(len, 1.5)} height={16} rx={2} className={BAR[tone]} />
            <T x={W - 16} y={cy} size={12} anchor="end" tone={tone === "default" ? "default" : tone}>
              {item.display}
            </T>
          </g>
        );
      })}
      {group.refLine && (
        <g>
          <Dashed
            x1={zero + scale(group.refLine.value)}
            y1={rowsTop - 4}
            x2={zero + scale(group.refLine.value)}
            y2={rowsTop + group.items.length * rowH + 2}
          />
          <T x={zero + scale(group.refLine.value)} y={rowsTop + group.items.length * rowH + 12} size={11} tone="muted">
            {group.refLine.label}
          </T>
        </g>
      )}
    </g>
  );
}

/** 板：中央に値段、左に売り注文、右に買い注文 */
export function OrderBook({ label, rows, marketBuyAt }: { label: string } & Spec<"order-book">) {
  const ROW_H = 30;
  const TOP = 36;
  const PRICE_X = 170;
  const PRICE_W = 80;
  const max = Math.max(...rows.map((r) => Math.max(r.sell ?? 0, r.buy ?? 0)));
  const len = (q: number) => (q / max) * 110;
  const h = TOP + rows.length * ROW_H + 44;

  return (
    <Svg h={h} label={label}>
      <T x={95} y={18} size={12} tone="down">売りたい株数</T>
      <T x={210} y={18} size={12} tone="muted">値段（円）</T>
      <T x={325} y={18} size={12} tone="up">買いたい株数</T>
      {rows.map((r, i) => {
        const y = TOP + i * ROW_H;
        const cy = y + ROW_H / 2;
        const best = r.price === marketBuyAt;
        return (
          <g key={r.price}>
            <Box x={PRICE_X} y={y + 3} w={PRICE_W} h={ROW_H - 6} tone={best ? "accent" : "default"} />
            <T x={PRICE_X + PRICE_W / 2} y={cy} size={13} tone={best ? "accent" : "default"}>
              {yen(r.price)}
            </T>
            {r.sell !== undefined && (
              <g>
                <rect x={PRICE_X - 6 - len(r.sell)} y={cy - 8} width={len(r.sell)} height={16} rx={2} className="fill-down/70" />
                <T x={PRICE_X - 12 - len(r.sell)} y={cy} size={12} anchor="end" tone="down">
                  {yen(r.sell)}
                </T>
              </g>
            )}
            {r.buy !== undefined && (
              <g>
                <rect x={PRICE_X + PRICE_W + 6} y={cy - 8} width={len(r.buy)} height={16} rx={2} className="fill-up/70" />
                <T x={PRICE_X + PRICE_W + 12 + len(r.buy)} y={cy} size={12} anchor="start" tone="up">
                  {yen(r.buy)}
                </T>
              </g>
            )}
            {best && (
              <T x={PRICE_X + PRICE_W + 10} y={cy} size={12} anchor="start" tone="accent">
                ◀ 成行の買いはここで約定
              </T>
            )}
          </g>
        );
      })}
      <line
        x1={16}
        x2={W - 16}
        y1={TOP + rows.filter((r) => r.sell !== undefined).length * ROW_H}
        y2={TOP + rows.filter((r) => r.sell !== undefined).length * ROW_H}
        strokeWidth={1}
        strokeDasharray="3 3"
        className="stroke-line"
      />
      <T x={210} y={h - 18} size={12} tone="muted">上は売りたい人、下は買いたい人の注文</T>
    </Svg>
  );
}

/** 階段図：from から to までの棒を並べる（損益計算書） */
export function Waterfall({ label, steps }: { label: string } & Spec<"waterfall">) {
  const BOTTOM = 228;
  const PLOT_H = 190;
  const max = Math.max(...steps.map((s) => Math.max(s.from, s.to)));
  const y = (v: number) => BOTTOM - (v / max) * PLOT_H;
  const colW = 56;
  const step = (W - 32) / steps.length;
  const cx = (i: number) => 16 + step * i + step / 2;

  return (
    <Svg h={274} label={label}>
      {steps.map((s, i) => {
        const top = y(Math.max(s.from, s.to));
        const bottom = y(Math.min(s.from, s.to));
        const tone: Tone = s.tone ?? "default";
        return (
          <g key={s.label}>
            <rect x={cx(i) - colW / 2} y={top} width={colW} height={Math.max(bottom - top, 2)} rx={2} className={BAR[tone]} />
            <T x={cx(i)} y={top - 10} size={11} tone={tone}>
              {s.display}
            </T>
            <T x={cx(i)} y={BOTTOM + 16} size={11}>
              {s.label}
            </T>
            {i < steps.length - 1 && (
              <Dashed x1={cx(i) + colW / 2} y1={y(s.to)} x2={cx(i + 1) - colW / 2} y2={y(s.to)} />
            )}
          </g>
        );
      })}
      <line x1={16} x2={W - 16} y1={BOTTOM} y2={BOTTOM} strokeWidth={1} className="stroke-line" />
      <T x={210} y={262} size={12} tone="muted">売上から費用や税金を引いて、最後に残るのが純利益</T>
    </Svg>
  );
}

/** 株価を「1年分の利益（EPS）」の積み木で表す（PER） */
export function PerStack({ label, companies }: { label: string } & Spec<"per-stack">) {
  const BOTTOM = 246;
  const BLOCK_H = 9;
  const GAP = 2;
  const colW = 90;
  const cx = (i: number) => (W / companies.length) * (i + 0.5);

  return (
    <Svg h={300} label={label}>
      <rect x={292} y={18} width={22} height={BLOCK_H} rx={1} className="fill-amber/70" />
      <T x={320} y={22} size={11} tone="muted" anchor="start">＝ 1年分の利益</T>
      {companies.map((c, i) => {
        const per = Math.round(c.price / c.eps);
        return (
          <g key={c.name}>
            {Array.from({ length: per }, (_, k) => (
              <rect
                key={k}
                x={cx(i) - colW / 2}
                y={BOTTOM - (k + 1) * (BLOCK_H + GAP)}
                width={colW}
                height={BLOCK_H}
                rx={1}
                className="fill-amber/70"
              />
            ))}
            <T x={cx(i)} y={BOTTOM - per * (BLOCK_H + GAP) - 12} size={13} tone="accent">
              {`${per}年分`}
            </T>
            <T x={cx(i)} y={BOTTOM + 18} size={13}>
              {`${c.name}：株価${yen(c.price)}円`}
            </T>
            <T x={cx(i)} y={BOTTOM + 38} size={12} tone="muted">
              {`1年の利益${yen(c.eps)}円 → PER ${per}倍`}
            </T>
          </g>
        );
      })}
    </Svg>
  );
}

/** 折れ線グラフ（複利と単利など） */
export function LineChart({ label, xLabels, unit, series, marks }: { label: string } & Spec<"line">) {
  const LEFT = 52;
  const RIGHT = W - 20;
  const TOP = 40;
  const BOTTOM = 212;
  const n = series[0].values.length;
  const max = Math.ceil(Math.max(...series.flatMap((s) => s.values)) / 100) * 100;
  const x = (i: number) => LEFT + ((RIGHT - LEFT) * i) / (n - 1);
  const y = (v: number) => BOTTOM - (v / max) * (BOTTOM - TOP);
  const ticks = Array.from({ length: max / 100 }, (_, i) => (i + 1) * 100);
  const xTickAt = xLabels.map((_, i) => Math.round(((n - 1) * i) / (xLabels.length - 1)));

  return (
    <Svg h={256} label={label}>
      {series.map((s, k) => (
        <g key={s.name}>
          <line x1={LEFT + k * 96} x2={LEFT + k * 96 + 20} y1={16} y2={16} strokeWidth={2.5} strokeDasharray={s.dashed ? "5 4" : undefined} className={STROKE[s.tone]} />
          <T x={LEFT + k * 96 + 26} y={16} size={12} anchor="start" tone={s.tone === "default" ? "muted" : s.tone}>
            {s.name}
          </T>
        </g>
      ))}
      {ticks.map((t) => (
        <g key={t}>
          <line x1={LEFT} x2={RIGHT} y1={y(t)} y2={y(t)} strokeWidth={1} strokeDasharray="2 4" className="stroke-line" />
          <T x={LEFT - 6} y={y(t)} size={11} tone="muted" anchor="end">
            {`${t}${unit}`}
          </T>
        </g>
      ))}
      <line x1={LEFT} x2={RIGHT} y1={BOTTOM} y2={BOTTOM} strokeWidth={1} className="stroke-line" />
      {xTickAt.map((i, k) => (
        <T key={i} x={x(i)} y={BOTTOM + 16} size={11} tone="muted">
          {xLabels[k]}
        </T>
      ))}
      {series.map((s) => (
        <polyline
          key={s.name}
          points={s.values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ")}
          fill="none"
          strokeWidth={2.5}
          strokeDasharray={s.dashed ? "5 4" : undefined}
          strokeLinejoin="round"
          className={STROKE[s.tone]}
        />
      ))}
      {series.map((s, k) =>
        marks.map((i) => (
          <g key={`${s.name}-${i}`}>
            <circle cx={x(i)} cy={y(s.values[i])} r={3.5} className={TEXT[s.tone === "default" ? "muted" : s.tone]} />
            {/* 線と重ならないよう、1本目は点の左上、2本目は点の右下（右端だけ左下）に書く */}
            <T
              x={k === 0 || i === n - 1 ? x(i) - 8 : x(i) + 8}
              y={y(s.values[i]) + (k === 0 ? -12 : 13)}
              size={11}
              anchor={k === 0 || i === n - 1 ? "end" : "start"}
              tone={s.tone === "default" ? "muted" : s.tone}
            >
              {`${Number.isInteger(s.values[i]) ? "" : "約"}${Math.round(s.values[i])}${unit}`}
            </T>
          </g>
        )),
      )}
    </Svg>
  );
}

