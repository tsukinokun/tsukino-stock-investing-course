import { candlesFromCloses, pricePath } from "../chartData";
import type { Lesson } from "../types";

// しばらく横ばいだった株が、ある日の大きな出来高とともに上がりはじめる架空の値動き
const BREAKOUT_DAY = 24;
const closes = pricePath(1000, [
  [24, 1010],
  [1, 1065],
  [15, 1180],
], 9, 0.006);
const volumes = closes.map((_, i) => {
  if (i < BREAKOUT_DAY) return 800 + ((i * 37) % 300);
  if (i === BREAKOUT_DAY) return 4200;
  return Math.round(2600 - (i - BREAKOUT_DAY) * 80 + ((i * 53) % 400));
});
const breakout = candlesFromCloses(closes, { seed: 31, volumes });

export const lesson: Lesson = {
  slug: "volume",
  chapter: 4,
  number: 3,
  title: "出来高",
  summary: "どれだけ売り買いされたか。値動きの「勢い」と人気を表す数字。",
  blocks: [
    {
      type: "tsukino",
      text: "チャートの下に、棒グラフが表示されているのを見たことはありますか？あれが今日学ぶ「**出来高**」です。",
    },

    { type: "heading", text: "出来高ってなに？" },
    {
      type: "term",
      term: "出来高",
      reading: "できだか",
      description:
        "一定の期間に、売り買いが成立した株の数。例えば、Aさんが売った100株をBさんが買ったら、出来高は100株です。",
    },
    {
      type: "term",
      term: "売買代金",
      reading: "ばいばいだいきん",
      description:
        "売り買いが成立した金額の合計。株価 × 出来高を、取引ごとに足し合わせたものです。株価が違う会社どうしの人気を比べるときに使います。",
    },
    {
      type: "tsukino",
      text: "出来高が多いということは、それだけたくさんの人が売り買いしている、つまり**注目されている**ということなんです。",
    },

    { type: "heading", text: "株価と出来高を一緒に見る" },
    {
      type: "chart",
      caption: "株価と出来高",
      candles: breakout,
      showVolume: true,
      markers: [{ index: BREAKOUT_DAY, label: "出来高急増" }],
      note: "しばらく横ばいだった株価が、出来高が急に増えた日をきっかけに上がり初めています。",
    },
    {
      type: "table",
      caption: "組み合わせの見方",
      headers: ["株価", "出来高", "考えられること"],
      rows: [
        ["上がる", "増える", "たくさんの人が買っていて、**勢いがある**"],
        ["上がる", "減る", "買う人が少なくなってきて、勢いが弱まっているかもしれない"],
        ["下がる", "増える", "たくさんの人が売っていて、**売りの勢いが強い**"],
        ["横ばい", "少ない", "あまり注目されていない"],
      ],
    },
    {
      type: "text",
      text: "大きなニュースや決算発表があると、出来高が急に増えることがよくあります。出来高が増えた日は、「何かが起きた日」の目印になります。",
    },

    { type: "heading", text: "出来高が少ない株の注意点" },
    {
      type: "term",
      term: "流動性",
      reading: "りゅうどうせい",
      description:
        "売りたいときに売れて、買いたいときに買える、取引のしやすさのこと。出来高が多い株は流動性が高いといいます。",
    },
    { type: "student", text: "出来高が少ないと、何か困るんですか？" },
    {
      type: "tsukino",
      text: "売りたいときに、買ってくれる人がなかなか見つからないことがあるんです。少しの注文で株価が大きく動いたり、成行注文が思わぬ値段で約定したりもしやすいので、気をつけてくださいね。",
    },

    {
      type: "summary",
      items: [
        "**出来高**は、売り買いが成立した株の数。多いほど注目されている",
        "**売買代金**は、売り買いが成立した金額の合計",
        "株価が上がって出来高も増えていれば、勢いがあると考えられる",
        "出来高が少ない株は**流動性**が低く、売りたいときに売れないことがある",
      ],
    },
  ],
  quiz: [
    {
      question: "出来高の説明として正しいものは？",
      choices: [
        "会社の1年間の売上",
        "売り買いが成立した株の数",
        "株主の人数",
        "株価の1日の値上がり幅",
      ],
      answer: 1,
      explanation: "**出来高**は、一定の期間に売り買いが成立した株の数です。",
    },
    {
      question: "Aさんが売った300株を、Bさんが買った。この取引の出来高は？",
      choices: ["0株", "150株", "600株", "300株"],
      answer: 3,
      explanation: "売りと買いがそろって1つの取引なので、出来高は**300株**です。",
    },
    {
      question: "株価が上がり、出来高も増えているときに考えられることは？",
      choices: [
        "たくさんの人が買っていて、勢いがある",
        "誰も注目していない",
        "取引が停止されている",
        "必ず翌日に値下がりする",
      ],
      answer: 0,
      explanation: "多くの人が買っていて、上昇の**勢いがある**と考えられます。",
    },
    {
      question: "売りたいときに売れて、買いたいときに買える、取引のしやすさを何という？",
      choices: ["配当性向", "流動性", "自己資本比率", "レバレッジ"],
      answer: 1,
      explanation: "**流動性**です。出来高が多い株ほど流動性が高いと言えます。",
    },
    {
      question: "出来高がとても少ない株の注意点として正しいものは？",
      choices: [
        "株価がまったく動かなくなる",
        "配当が必ず多くなる",
        "少しの注文で株価が大きく動いたり、売りたいときに売れなかったりする",
        "NISAで買えなくなる",
      ],
      answer: 2,
      explanation: "流動性が低いと、思わぬ値段で約定したり、売りたいときに売れなかったりします。",
    },
  ],
  certificate: {
    company: "みつばち運送株式会社",
    companyEn: "MITSUBACHI LOGISTICS",
    code: "TK17",
    emoji: "🐝",
    color: "#c9a227",
    flavor: "賑わう巣ほど、たくさんの荷物が行き来します。",
  },
};
