/**
 * つきの。の顔アイコン。全身イラストの顔の部分だけを切り出して表示する。
 * 元の絵は左向きなので、右側の吹き出しの方を向くように左右反転している。
 */
export function TsukinoAvatar({ size = 56 }: { size?: number }) {
  return (
    <div
      role="img"
      aria-label="つきの。"
      className="pixelated shrink-0 -scale-x-100 rounded-full border-2 border-amber/70 bg-panel-2"
      style={{
        width: size,
        height: size,
        backgroundImage: "url(/images/tsukino.webp)",
        backgroundSize: "124% auto",
        backgroundPosition: "57% 9%",
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}
