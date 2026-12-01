/** 仕組みを表す図（流れ・カレンダー・天秤・箱・コイン） */
import { Arrow, Box, Svg, T, W } from "./parts";

/** 1-3：注文の流れ */
export function OrderFlow({ label }: { label: string }) {
  return (
    <Svg h={290} label={label}>
      <Box x={16} y={16} w={168} h={52} tone="up" />
      <T x={100} y={34}>あなた</T>
      <T x={100} y={54} size={11} tone="up">買いたい</T>
      <Box x={236} y={16} w={168} h={52} tone="down" />
      <T x={320} y={34}>売りたい人</T>
      <T x={320} y={54} size={11} tone="down">売りたい</T>

      <Arrow x1={100} y1={70} x2={100} y2={108} tone="up" />
      <T x={108} y={89} size={11} tone="up" anchor="start">買い注文</T>
      <Arrow x1={320} y1={70} x2={320} y2={108} tone="down" />
      <T x={312} y={89} size={11} tone="down" anchor="end">売り注文</T>

      <Box x={16} y={110} w={168} h={44} />
      <T x={100} y={132}>証券会社</T>
      <Box x={236} y={110} w={168} h={44} />
      <T x={320} y={132}>証券会社</T>

      <Arrow x1={100} y1={156} x2={150} y2={204} tone="up" />
      <Arrow x1={320} y1={156} x2={270} y2={204} tone="down" />

      <Box x={110} y={206} w={200} h={64} tone="accent" />
      <T x={210} y={228} size={15} tone="accent">証券取引所</T>
      <T x={210} y={250} size={11} tone="muted">買いと売りが出会う場所</T>
    </Svg>
  );
}

/** 1-5：権利付最終日と権利確定日 */
export function RightsTimeline({ label }: { label: string }) {
  const days = [
    { x: 16, day: "水曜日", name: "権利付最終日", sub: "ここまでに買う", tone: "accent" as const },
    { x: 148, day: "木曜日", name: "1営業日後", sub: "", tone: "default" as const },
    { x: 280, day: "金曜日", name: "権利確定日", sub: "株主として記録", tone: "up" as const },
  ];
  return (
    <Svg h={200} label={label}>
      {days.map((d) => (
        <g key={d.day}>
          <Box x={d.x} y={24} w={124} h={78} tone={d.tone} />
          <T x={d.x + 62} y={44} tone="muted" size={12}>{d.day}</T>
          {d.name && (
            <T x={d.x + 62} y={66} tone={d.tone === "default" ? "muted" : d.tone}>
              {d.name}
            </T>
          )}
          {d.sub && <T x={d.x + 62} y={86} size={11} tone="muted">{d.sub}</T>}
        </g>
      ))}
      <Arrow x1={78} y1={124} x2={342} y2={124} tone="accent" />
      <T x={210} y={144} size={12} tone="accent">受け渡しに 2営業日</T>
      <T x={210} y={176} size={12} tone="muted">例：権利確定日が金曜日なら、水曜日までに買う</T>
    </Svg>
  );
}

/** 1-6：需要と供給の天秤 */
export function SupplyDemand({ label }: { label: string }) {
  return (
    <Svg h={220} label={label}>
      <Scale cx={105} heavy="left" />
      <T x={105} y={22}>買いたい人が多い</T>
      <T x={105} y={42} size={12} tone="muted">買い ＞ 売り</T>
      <T x={105} y={186} size={14} tone="up">株価 ▲ 上がりやすい</T>

      <line x1={W / 2} y1={12} x2={W / 2} y2={204} strokeWidth={1} className="stroke-line" />

      <Scale cx={315} heavy="right" />
      <T x={315} y={22}>売りたい人が多い</T>
      <T x={315} y={42} size={12} tone="muted">買い ＜ 売り</T>
      <T x={315} y={186} size={14} tone="down">株価 ▼ 下がりやすい</T>
    </Svg>
  );
}

function Scale({ cx, heavy }: { cx: number; heavy: "left" | "right" }) {
  const pivotY = 124;
  const half = 78;
  // 重い側が下がる（左が重いなら左端が tilt だけ下）
  const tilt = heavy === "left" ? 16 : -16;
  const beamY = (dx: number) => pivotY - (tilt * dx) / half;

  // 皿（横向きの短い板）と、その上に積んだ注文のブロック
  const pan = (dx: number, n: number, word: string, tone: "up" | "down") => {
    const x = cx + dx;
    const plateY = beamY(dx) - 5;
    return (
      <g>
        <line x1={x} y1={beamY(dx)} x2={x} y2={plateY} strokeWidth={1.5} className="stroke-muted" />
        <line x1={x - 22} y1={plateY} x2={x + 22} y2={plateY} strokeWidth={3} strokeLinecap="round" className="stroke-muted" />
        {Array.from({ length: n }, (_, i) => {
          const y = plateY - 3 - 20 * (i + 1);
          return (
            <g key={i}>
              <Box x={x - 18} y={y} w={36} h={18} tone={tone} />
              <T x={x} y={y + 9} size={11} tone={tone}>
                {word}
              </T>
            </g>
          );
        })}
      </g>
    );
  };

  return (
    <g>
      <polygon points={`${cx},${pivotY} ${cx - 12},${pivotY + 26} ${cx + 12},${pivotY + 26}`} className="fill-muted" />
      <line x1={cx - half} y1={beamY(-half)} x2={cx + half} y2={beamY(half)} strokeWidth={2.5} strokeLinecap="round" className="stroke-ink" />
      {pan(-64, heavy === "left" ? 3 : 1, "買い", "up")}
      {pan(64, heavy === "right" ? 3 : 1, "売り", "down")}
    </g>
  );
}

/** 2-2：NISAの2つの枠と生涯の上限 */
export function NisaFrames({ label }: { label: string }) {
  return (
    <Svg h={250} label={label}>
      <T x={90} y={18} size={12} tone="muted">1年間に使える枠</T>
      <Box x={16} y={32} w={148} h={50} tone="up" />
      <T x={90} y={48} size={12}>つみたて投資枠</T>
      <T x={90} y={68} size={14} tone="up">年120万円</T>
      <Box x={16} y={88} w={148} h={100} tone="up" />
      <T x={90} y={126} size={12}>成長投資枠</T>
      <T x={90} y={148} size={14} tone="up">年240万円</T>
      <T x={90} y={208} size={12} tone="muted">合計 年360万円</T>

      <Arrow x1={170} y1={110} x2={208} y2={110} tone="accent" />

      <Box x={216} y={32} w={188} h={176} tone="accent" />
      <T x={310} y={18} size={12} tone="muted">生涯で使える上限</T>
      <T x={310} y={58} size={16} tone="accent">1,800万円</T>
      <Box x={228} y={92} w={164} h={104} dashed />
      <T x={310} y={132} size={12}>うち成長投資枠は</T>
      <T x={310} y={154} size={13} tone="up">1,200万円まで</T>
      <T x={310} y={230} size={12} tone="muted">非課税の期間は無期限</T>
    </Svg>
  );
}

/** 3-1②：貸借対照表 */
export function BalanceSheet({ label }: { label: string }) {
  return (
    <Svg h={236} label={label}>
      <T x={115} y={16} size={12} tone="muted">持っているもの</T>
      <T x={305} y={16} size={12} tone="muted">お金の出どころ</T>

      <Box x={40} y={30} w={150} h={170} tone="accent" />
      <T x={115} y={92} size={16} tone="accent">資産</T>
      <T x={115} y={122} size={11} tone="muted">現金・お店・</T>
      <T x={115} y={138} size={11} tone="muted">オーブン・材料など</T>

      <T x={210} y={115} size={18} tone="muted">＝</T>

      <Box x={230} y={30} w={150} h={70} tone="down" />
      <T x={305} y={54} size={15} tone="down">負債</T>
      <T x={305} y={78} size={11} tone="muted">返す必要があるお金</T>
      <Box x={230} y={104} w={150} h={96} tone="up" />
      <T x={305} y={138} size={15} tone="up">純資産</T>
      <T x={305} y={162} size={11} tone="muted">返す必要がないお金</T>

      <T x={210} y={222} size={12} tone="muted">左右の合計は必ず同じ（資産 ＝ 負債 ＋ 純資産）</T>
    </Svg>
  );
}

/** 6-1：円安・円高（1ドルを買うのに必要な円。1枚＝10円） */
export function Fx({ label, from, to }: { label: string; from: number; to: number }) {
  const coin = 10;
  const row = (y: number, yen: number, base: number) => (
    <g>
      <Box x={16} y={y - 18} w={116} h={36} />
      <T x={74} y={y} size={13}>{`1ドル＝${yen}円`}</T>
      {Array.from({ length: yen / coin }, (_, i) => (
        <circle
          key={i}
          cx={150 + i * 17}
          cy={y}
          r={7}
          strokeWidth={1.2}
          className={i < base / coin ? "fill-amber/25 stroke-amber" : "fill-down/25 stroke-down"}
        />
      ))}
    </g>
  );
  return (
    <Svg h={200} label={label}>
      <T x={404} y={14} size={11} tone="muted" anchor="end">○ 1枚＝10円</T>
      {row(46, from, from)}
      <Arrow x1={74} y1={68} x2={74} y2={94} />
      {row(116, to, from)}
      <T x={150 + (from / coin) * 17 + 2} y={142} size={11} tone="down" anchor="start">
        {`${to - from}円 多く必要`}
      </T>
      <T x={210} y={180} size={15} tone="accent">円の価値が下がった ＝ 円安</T>
    </Svg>
  );
}

/** 5-3：投資信託の仕組み */
export function Fund({ label }: { label: string }) {
  const people = ["あなた", "Aさん", "Bさん", "Cさん"];
  const companies = ["A社", "B社", "C社", "D社", "E社", "F社", "G社", "H社"];
  return (
    <Svg h={270} label={label}>
      {people.map((p, i) => (
        <g key={p}>
          <Box x={16 + i * 101} y={14} w={86} h={36} tone={i === 0 ? "up" : "default"} />
          <T x={59 + i * 101} y={32} size={12} tone={i === 0 ? "up" : "default"}>{p}</T>
          <Arrow x1={59 + i * 101} y1={52} x2={150 + i * 40} y2={94} tone="up" width={1.2} />
        </g>
      ))}
      <Box x={110} y={96} w={200} h={56} tone="accent" />
      <T x={210} y={116} size={15} tone="accent">投資信託</T>
      <T x={210} y={138} size={11} tone="muted">運用のプロがまとめて運用</T>
      {companies.map((c, i) => (
        <g key={c}>
          <line x1={210} y1={154} x2={36 + i * 50} y2={196} strokeWidth={1} className="stroke-muted" />
          <Box x={16 + i * 50} y={198} w={40} h={30} />
          <T x={36 + i * 50} y={213} size={11}>{c}</T>
        </g>
      ))}
      <T x={210} y={252} size={12} tone="muted">1本で、たくさんの会社に分散して投資できる</T>
    </Svg>
  );
}
