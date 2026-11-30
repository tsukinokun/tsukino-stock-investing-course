import type { Candle } from "./types";

/** 毎回同じ結果になる乱数（図が表示のたびに変わらないように） */
function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * 終値の流れを作る。
 * segments は [日数, その区間の最後の株価] の並び。区間内は直線で結び、少しゆらぎを加える。
 */
export function pricePath(start: number, segments: [number, number][], seed = 1, wobble = 0.012) {
  const rand = seeded(seed);
  const closes: number[] = [];
  let from = start;
  for (const [days, to] of segments) {
    for (let d = 1; d <= days; d++) {
      const base = from + ((to - from) * d) / days;
      closes.push(Math.round(base * (1 + (rand() - 0.5) * 2 * wobble)));
    }
    from = to;
  }
  return closes;
}

/** 終値の並びから、始値・高値・安値・出来高をそれらしく作る */
export function candlesFromCloses(
  closes: number[],
  { seed = 7, baseVolume = 1000, volumes }: { seed?: number; baseVolume?: number; volumes?: number[] } = {},
): Candle[] {
  const rand = seeded(seed);
  return closes.map((c, i) => {
    const prev = i === 0 ? c * 0.99 : closes[i - 1];
    const range = Math.max(Math.abs(c - prev), c * 0.008);
    const o = Math.round(prev + (rand() - 0.5) * range * 0.6);
    const h = Math.round(Math.max(o, c) + rand() * range * 0.6);
    const l = Math.round(Math.min(o, c) - rand() * range * 0.6);
    const v = volumes?.[i] ?? Math.round(baseVolume * (0.7 + rand() * 0.6));
    return { o, h, l, c, v };
  });
}
