import type { Lesson } from "../types";

export const lesson: Lesson = {
  slug: "pbr",
  chapter: 3,
  number: 3,
  title: "PBR（株価純資産倍率）",
  summary: "会社の「財産」と比べて株価は高い？「1倍割れ」の意味。",
  blocks: [
    {
      type: "tsukino",
      text: "前回のPERは「利益」と比べる物差しでした。今日のPBRは、会社が持っている「**財産**」と比べる物差しです。",
    },

    { type: "heading", text: "まずはBPS（1株あたり純資産）" },
    {
      type: "text",
      text: "決算書の記事で、貸借対照表の「**純資産**」を学びました。返す必要のない、会社自身のお金のことでしたね。",
    },
    {
      type: "term",
      term: "BPS",
      reading: "ビーピーエス",
      fullName: "Book-value Per Share",
      description: "1株あたり純資産。純資産を、発行済株式数で割った数字です。",
    },

    { type: "heading", text: "PBR ＝ 株価 ÷ BPS" },
    {
      type: "term",
      term: "PBR",
      reading: "ピービーアール",
      fullName: "Price Book-value Ratio",
      description:
        "株価純資産倍率。**株価 ÷ BPS**で計算します。「株価が、1株あたりの純資産の何倍か」を表します。",
    },
    {
      type: "table",
      caption: "PBRの計算例（架空の会社）",
      headers: ["項目", "数字"],
      rows: [
        ["純資産", "100億円"],
        ["発行済株式数", "1億株"],
        ["BPS", "100億円 ÷ 1億株 ＝ **100円**"],
        ["株価", "80円"],
        ["PBR", "80円 ÷ 100円 ＝ **0.8倍**"],
      ],
    },

    {
      type: "figure",
      caption: "株価が1株あたり純資産より安い＝1倍割れ",
      figure: {
        kind: "bars",
        groups: [
          {
            items: [
              { label: "1株あたり純資産", value: 100, display: "100円" },
              { label: "株価", value: 80, display: "80円", tone: "down" },
            ],
            refLine: { value: 100, label: "PBR 1倍のライン" },
          },
        ],
      },
      point: "株価が純資産のラインに届いていないので、PBRは0.8倍（1倍割れ）です。",
    },
    { type: "heading", text: "「PBR1倍」が目安になる理由" },
    {
      type: "tsukino",
      text: "PBRが1倍ということは、株価と、1株あたりの純資産がちょうど同じということです。純資産は、会社をたたんで借金を返したあとに残るお金に近いので、「**解散価値**」と呼ばれることもあります。",
    },
    {
      type: "table",
      caption: "PBRの見方",
      headers: ["PBR", "意味"],
      rows: [
        ["1倍より大きい", "市場が、会社の財産以上の価値（これからの稼ぐ力など）を認めている"],
        ["1倍ちょうど", "株価 ＝ 1株あたりの純資産"],
        ["1倍より小さい（**1倍割れ**）", "株価が、会社の財産より安く評価されている"],
      ],
    },
    { type: "student", text: "1倍割れなら、財産より安く買えるってことですよね？お得なんじゃ…？" },
    {
      type: "tsukino",
      text: "割安の可能性はあります。でも、「この会社は財産をうまく使って儲けを出せていない」と市場に思われている場合もあるんです。安いのには理由があることも多いんですよ。",
    },
    {
      type: "text",
      text: "2023年には東京証券取引所が、特にPBRが1倍を下回る会社などに向けて、株価や資本の使い方を意識した経営への改善を求めました。これをきっかけに、配当を増やしたり、事業を見直したりする会社が増えています。",
    },
    {
      type: "list",
      items: [
        "PBRもPERと同じく、業種によって水準が違います",
        "純資産が大きくても、実際の価値が帳簿の数字より低い財産（売れない在庫など）が含まれていることもあります",
      ],
    },

    {
      type: "summary",
      items: [
        "**BPS**（1株あたり純資産）＝ 純資産 ÷ 発行済株式数",
        "**PBR** ＝ 株価 ÷ BPS。株価が純資産の何倍かを表す",
        "PBR1倍は、株価と1株あたり純資産が同じ（解散価値）",
        "**1倍割れ**は割安の可能性もあるが、評価が低い理由があることも",
      ],
    },
  ],
  quiz: [
    {
      question: "PBRを求める式として正しいものは？",
      choices: ["株価 ÷ EPS", "株価 × BPS", "株価 ÷ BPS", "純資産 ÷ 売上高"],
      answer: 2,
      explanation: "**PBR ＝ 株価 ÷ BPS**（1株あたり純資産）です。",
    },
    {
      question: "BPSが500円、株価が1,000円の会社のPBRは？",
      choices: ["0.5倍", "2倍", "5倍", "500倍"],
      answer: 1,
      explanation: "1,000 ÷ 500 ＝ **2倍**です。",
    },
    {
      question: "PBRが1倍を下回っている状態を何という？",
      choices: ["1倍割れ", "ストップ安", "上場廃止", "ゴールデンクロス"],
      answer: 0,
      explanation: "株価が1株あたり純資産より安い状態で、**1倍割れ**と呼ばれます。",
    },
    {
      question: "PBR1倍割れについての考え方で正しいものは？",
      choices: [
        "必ず値上がりするので、すぐに買うべき",
        "会社が潰れることが決まっている",
        "PBRは低いほど、会社の財産が多いことを表す",
        "割安の可能性もあるが、財産をうまく使えていないと評価されている場合もある",
      ],
      answer: 3,
      explanation: "1倍割れは割安のサインのこともありますが、低い評価には理由があることも多いです。",
    },
    {
      question: "PBRの計算に使う「純資産」は、決算書のどの表にのっている？",
      choices: ["損益計算書", "貸借対照表", "株主名簿", "板"],
      answer: 1,
      explanation: "純資産は**貸借対照表**の右側にのっています。",
    },
  ],
  certificate: {
    company: "くまの不動産株式会社",
    companyEn: "KUMA REAL ESTATE CO.",
    code: "TK13",
    emoji: "🏠",
    color: "#6b5a8e",
    flavor: "財産の値打ちと、市場の値打ち。比べてみましょう。",
  },
};
