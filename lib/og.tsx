/**
 * SNS共有画像（OGP）の共通部品。
 * 画像の生成エンジンは TTF/OTF のフォントが必要なので、DotGothic16 を Google Fonts から
 * 「実際に使う文字だけ」取得する。ビルド時に1回だけ実行され、画像は静的に生成される。
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { chapters } from "@/content/chapters";
import { lessons } from "@/content/lessons";
import { SITE_NAME } from "./site";

export const OG_SIZE = { width: 1200, height: 630 };

const COLORS = {
  board: "#0a1224",
  panel: "#111d36",
  line: "#2a3d66",
  ink: "#e8eef8",
  muted: "#93a6c8",
  up: "#35e59c",
  down: "#ff5c70",
  amber: "#ffc23d",
};

export const OG_TICKER = [
  { label: "株式", change: 2.4 },
  { label: "上場", change: 4.2 },
  { label: "配当", change: 1.9 },
  { label: "PER", change: -0.4 },
  { label: "分散投資", change: 3.1 },
  { label: "リスク", change: -2.1 },
];

/** OGP画像に出てくる可能性のある文字をすべて集める（フォントの取得量を最小にするため） */
function glyphs() {
  const texts = [
    SITE_NAME,
    "つきの。先生と学ぶ初めての株式講座全6章・24記事会話形式で学んで確認テストに合格すると株券カードがもらえる株式の基本を一歩ずつ",
    "TSUKINO STOCK EXCHANGE MARKET OPEN LESSON CHAPTER 0123456789%.・｜●▲▼／",
    ...OG_TICKER.map((t) => t.label),
    ...chapters.map((c) => `第${c.number}章${c.title}`),
    ...lessons.flatMap((l) => [l.title, l.summary]),
  ];
  return [...new Set(texts.join(""))].join("");
}

/**
 * フォントを取得する。ネットワーク通信なので "use cache" でキャッシュし、
 * ビルド時に取得した結果を静的な画像生成に使う。
 */
async function loadFontData(text: string) {
  "use cache";
  cacheLife("max");
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=DotGothic16&text=${encodeURIComponent(text)}`,
  ).then((r) => r.text());
  const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
  if (!url) throw new Error("OGP用フォント（DotGothic16）の取得に失敗しました");
  return fetch(url).then((r) => r.arrayBuffer());
}

/** ImageResponse に渡すフォント設定 */
export async function getOgFonts() {
  const data = await loadFontData(glyphs());
  return [{ name: "DotGothic16", data, style: "normal" as const, weight: 400 as const }];
}

// ローカルファイルの同期読み込みは「予測できる値」なので、モジュールの読み込み時に1回だけ用意する
const tsukinoSrc = `data:image/png;base64,${readFileSync(
  join(process.cwd(), "assets/og/tsukino-upper.png"),
  "base64",
)}`;

/** 全画像共通の枠：上の帯・右のつきの。・下のティッカー */
export function OgFrame({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: COLORS.board,
        color: COLORS.ink,
        fontFamily: "DotGothic16",
        position: "relative",
      }}
    >
      {/* 上の帯 */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          height: 64,
          padding: "0 56px",
          borderBottom: `2px solid ${COLORS.line}`,
          background: COLORS.panel,
          fontSize: 22,
          letterSpacing: 6,
        }}
      >
        <span style={{ color: COLORS.amber }}>TSUKINO STOCK EXCHANGE</span>
        <span style={{ color: COLORS.up }}>● MARKET OPEN</span>
      </div>

      {/* 本文（右側はつきの。のために空ける） */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          flex: 1,
          alignItems: "flex-start",
          padding: "0 380px 0 64px",
        }}
      >
        {children}
      </div>

      {/* 下のティッカー */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 40,
          height: 58,
          padding: "0 56px",
          borderTop: `2px solid ${COLORS.line}`,
          background: "#050a16",
          fontSize: 24,
        }}
      >
        {OG_TICKER.map((t) => (
          <span key={t.label} style={{ display: "flex", gap: 10 }}>
            <span>{t.label}</span>
            <span style={{ color: t.change >= 0 ? COLORS.up : COLORS.down }}>
              {t.change >= 0 ? "▲" : "▼"}
              {Math.abs(t.change).toFixed(1)}%
            </span>
          </span>
        ))}
      </div>

      {/* つきの。 */}
      {/* eslint-disable-next-line @next/next/no-img-element -- OGP画像の生成では <img> を使う */}
      <img
        src={tsukinoSrc}
        alt=""
        width={373}
        height={620}
        style={{ position: "absolute", right: 40, bottom: 60, height: 506, width: 304 }}
      />
    </div>
  );
}

export const OG_COLORS = COLORS;
