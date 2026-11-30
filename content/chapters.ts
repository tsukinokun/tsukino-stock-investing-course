import type { Chapter } from "./types";

export const chapters: Chapter[] = [
  {
    number: 1,
    title: "株式のことば",
    description: "株・株主・上場・株価・配当…。まずはニュースで聞く基本の言葉をわかるようにしよう。",
  },
  {
    number: 2,
    title: "はじめる準備",
    description: "株を買うまでに必要なこと。",
    topics: ["証券口座", "NISAと税金", "株の買い方と単元株", "注文の種類と板"],
  },
  {
    number: 3,
    title: "会社を調べる",
    description: "会社の成績表を読んで、株価が高いか安いかを考える。",
    topics: ["決算書の超入門", "PER", "PBR", "ROEと配当利回り"],
  },
  {
    number: 4,
    title: "チャートを読む",
    description: "株価の動きをグラフで読む。",
    topics: ["ローソク足", "移動平均線とトレンド", "出来高"],
  },
  {
    number: 5,
    title: "戦略とリスク管理",
    description: "大きく失敗しないための考え方。",
    topics: ["分散投資", "長期・積立投資", "投資信託とETF", "投資の心理と失敗パターン"],
  },
  {
    number: 6,
    title: "ステップアップ",
    description: "世の中の動きと株価のつながり。",
    topics: ["金利・為替と株価", "米国株の基礎", "信用取引のリスク"],
  },
];
