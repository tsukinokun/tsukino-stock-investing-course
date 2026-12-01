/**
 * 図解の共通部品。電光掲示板風（細い線・ドット文字）で、色はテーマのトークンを使う。
 * 色の意味：accent＝主役・強調、up＝買い・増える、down＝売り・減る
 */
import type { Tone } from "@/content/types";

/** 全ての図の横幅（viewBox）。スマホでも文字が読めるよう小さめにし、PCでは表示幅を制限する */
export const W = 420;

export const BOX: Record<Tone, string> = {
  default: "fill-panel-2 stroke-line",
  accent: "fill-amber/15 stroke-amber",
  up: "fill-up/15 stroke-up",
  down: "fill-down/15 stroke-down",
};

export const TEXT: Record<Tone | "muted", string> = {
  default: "fill-ink",
  muted: "fill-muted",
  accent: "fill-amber",
  up: "fill-up",
  down: "fill-down",
};

export const BAR: Record<Tone, string> = {
  default: "fill-muted/60",
  accent: "fill-amber",
  up: "fill-up",
  down: "fill-down",
};

export const STROKE: Record<Tone, string> = {
  default: "stroke-muted",
  accent: "stroke-amber",
  up: "stroke-up",
  down: "stroke-down",
};

/** 図全体の <svg>。高さは図ごとに指定 */
export function Svg({ h, label, children }: { h: number; label: string; children: React.ReactNode }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${h}`}
      role="img"
      aria-label={label}
      className="mx-auto h-auto w-full max-w-[520px] font-dot"
    >
      {children}
    </svg>
  );
}

/** 文字。y は文字の中心 */
export function T({
  x,
  y,
  children,
  tone = "default",
  size = 13,
  anchor = "middle",
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  tone?: Tone | "muted";
  size?: number;
  anchor?: "start" | "middle" | "end";
}) {
  // スマホでは図が縮むので、小さい文字も12以上にして読めるようにする
  return (
    <text x={x} y={y} fontSize={Math.max(size, 12)} textAnchor={anchor} dominantBaseline="central" className={TEXT[tone]}>
      {children}
    </text>
  );
}

/** 角丸の箱 */
export function Box({
  x,
  y,
  w,
  h,
  tone = "default",
  dashed = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  tone?: Tone;
  dashed?: boolean;
}) {
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={4}
      strokeWidth={1.2}
      strokeDasharray={dashed ? "4 3" : undefined}
      className={BOX[tone]}
    />
  );
}

/** 矢印（線＋三角の頭） */
export function Arrow({
  x1,
  y1,
  x2,
  y2,
  tone = "default",
  width = 1.5,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  tone?: Tone;
  width?: number;
}) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const len = 8;
  const half = 4.5;
  const bx = x2 - len * Math.cos(angle);
  const by = y2 - len * Math.sin(angle);
  const px = half * Math.sin(angle);
  const py = -half * Math.cos(angle);
  const fill = TEXT[tone === "default" ? "muted" : tone];
  return (
    <g>
      <line x1={x1} y1={y1} x2={bx} y2={by} strokeWidth={width} className={STROKE[tone]} />
      <polygon
        points={`${x2},${y2} ${bx + px},${by + py} ${bx - px},${by - py}`}
        className={fill}
      />
    </g>
  );
}

/** 点線 */
export function Dashed({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={1} strokeDasharray="3 3" className="stroke-muted" />;
}
