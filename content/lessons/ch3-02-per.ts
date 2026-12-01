import type { Lesson } from "../types";

export const lesson: Lesson = {
  slug: "per",
  chapter: 3,
  number: 2,
  title: "PER（株価収益率）",
  summary: "株価は利益の何年分？割安・割高を考える物差し。",
  blocks: [
    { type: "student", text: "株価が1,000円の会社と5,000円の会社だと、どっちがお得なんですか？" },
    {
      type: "tsukino",
      text: "第1章で学んだ通り、株価の大きさだけでは比べられません。そこで使うのが、利益と比べる「**PER**」という物差しです。",
    },

    { type: "heading", text: "まずはEPS（1株あたり利益）" },
    {
      type: "term",
      term: "EPS",
      reading: "イーピーエス",
      fullName: "Earnings Per Share",
      description:
        "1株あたり利益。会社の当期純利益を、発行済株式数で割った数字です。「1株が1年でどれだけ稼いだか」を表します。",
    },
    {
      type: "table",
      caption: "EPSの計算例",
      headers: ["当期純利益", "発行済株式数", "EPS"],
      rows: [["10億円", "1,000万株", "10億円 ÷ 1,000万株 ＝ **100円**"]],
    },

    { type: "heading", text: "PER ＝ 株価 ÷ EPS" },
    {
      type: "term",
      term: "PER",
      reading: "ピーイーアール",
      fullName: "Price Earnings Ratio",
      description:
        "株価収益率。**株価 ÷ EPS**で計算します。「株価が、1株あたり利益の何年分か」を表し、利益に比べて株価が高いか安いかの目安になります。",
    },
    {
      type: "table",
      caption: "2つの架空の会社を比べてみよう",
      headers: ["", "A社", "B社"],
      rows: [
        ["株価", "1,000円", "5,000円"],
        ["EPS（1株あたり利益）", "50円", "500円"],
        ["PER", "1,000 ÷ 50 ＝ **20倍**", "5,000 ÷ 500 ＝ **10倍**"],
      ],
    },
    {
      type: "figure",
      caption: "PERは「株価が利益の何年分か」",
      figure: {
        kind: "per-stack",
        companies: [
          { name: "A社", price: 1000, eps: 50 },
          { name: "B社", price: 5000, eps: 500 },
        ],
      },
      point: "積み木の数が少ないB社のほうが、利益に比べて株価が割安かもしれない、と考えます。",
    },
    { type: "student", text: "株価はB社のほうが高いのに、PERはB社のほうが低いんですね。" },
    {
      type: "tsukino",
      text: "そうなんです。利益と比べると、B社の株価は「利益の10年分」、A社は「20年分」。PERが低いほど、**利益に比べて株価が割安**かもしれない、と考えます。",
    },

    { type: "heading", text: "PERを見るときの注意" },
    {
      type: "text",
      text: "日本の株では、PERの目安として「15倍前後」がよく使われます。ただし、PERが低いから必ずお得、とは限りません。",
    },
    {
      type: "table",
      caption: "PERが高い・低いときの見方",
      headers: ["", "考えられる理由"],
      rows: [
        ["PERが高い", "これから利益が大きく伸びると**期待**されている／人気が集まって割高になっている"],
        ["PERが低い", "利益に比べて**割安**／業績が悪くなりそうだと思われている"],
      ],
    },
    {
      type: "list",
      items: [
        "**業種によって目安が違います**。成長が期待されるIT（情報技術）企業はPERが高くなりやすい、など。同じ業種の会社どうしで比べましょう",
        "一時的に利益が大きく増えたり減ったりすると、PERが歪みます",
        "赤字（利益がマイナス）の会社は、PERを計算できません",
        "今年の予想利益で計算した**予想PER**と、去年の実績で計算した**実績PER**があります",
      ],
    },
    {
      type: "tsukino",
      text: "PERは「安い理由」「高い理由」を考えるきっかけになる数字です。数字一つで決めず、会社の中身とあわせて見てくださいね。",
    },

    {
      type: "summary",
      items: [
        "**EPS**（1株あたり利益）＝ 当期純利益 ÷ 発行済株式数",
        "**PER** ＝ 株価 ÷ EPS。株価が利益の何年分かを表す",
        "PERが低いと割安、高いと割高や成長期待のサインかもしれない",
        "業種によって目安が違うので、同じ業種どうしで比べる",
      ],
    },
  ],
  quiz: [
    {
      question: "PERを求める式として正しいものは？",
      choices: ["株価 × EPS", "株価 ÷ EPS", "EPS ÷ 株価", "純資産 ÷ 株価"],
      answer: 1,
      explanation: "**PER ＝ 株価 ÷ EPS**（1株あたり利益）です。",
    },
    {
      question: "当期純利益が20億円、発行済株式数が1,000万株の会社のEPSは？",
      choices: ["2円", "20円", "200円", "2,000円"],
      answer: 2,
      explanation: "20億円 ÷ 1,000万株 ＝ **200円**です。",
    },
    {
      question: "株価2,400円、EPS120円の会社のPERは？",
      choices: ["20倍", "2倍", "12倍", "288倍"],
      answer: 0,
      explanation: "2,400 ÷ 120 ＝ **20倍**です。",
    },
    {
      question: "PERについての考え方で正しいものは？",
      choices: [
        "PERが低い株は必ず値上がりする",
        "PERはどの業種でも同じ目安で比べられる",
        "赤字の会社ほどPERが低くなる",
        "PERが高いのは、成長が期待されているからかもしれない",
      ],
      answer: 3,
      explanation: "PERが高いのは成長期待や人気のサインのことがあります。低いから必ず上がるわけではなく、業種によって目安も違います。",
    },
    {
      question: "利益がマイナス（赤字）の会社のPERはどうなる？",
      choices: ["0倍になる", "計算できない（意味のある数字にならない）", "必ず15倍になる", "100倍をこえる"],
      answer: 1,
      explanation: "利益がマイナスだと、PERは意味のある数字として計算できません。",
    },
  ],
  certificate: {
    company: "めがね堂株式会社",
    companyEn: "MEGANEDO OPTICAL CO.",
    code: "TK12",
    emoji: "🔍",
    color: "#b0302f",
    flavor: "数字の向こうを見通す、つきの。先生お勧めの赤いフレーム。",
  },
};
