import type { Lesson } from "../types";

export const lesson: Lesson = {
  slug: "financial-statements",
  chapter: 3,
  number: 1,
  title: "決算書の超入門",
  summary: "会社の成績表「決算書」。まずは2つの表だけ読めればOK。",
  blocks: [
    {
      type: "tsukino",
      text: "第3章では、会社の中身を調べる方法を学びます。最初に読むのは、会社の成績表「**決算書**」です。",
    },
    { type: "student", text: "決算書って、数字がたくさん並んでいて難しそうです…。" },
    {
      type: "tsukino",
      text: "大丈夫です！最初は、2つの表のいくつかの数字だけ見れば十分ですよ。パン屋さんの例で考えてみましょう。",
    },

    { type: "heading", text: "決算ってなに？" },
    {
      type: "term",
      term: "決算",
      reading: "けっさん",
      description:
        "一定の期間（普通は1年）の、会社の儲けや財産をまとめること。日本では3月末を区切りにする「3月決算」の会社が多いです。",
    },
    {
      type: "term",
      term: "決算短信",
      reading: "けっさんたんしん",
      description:
        "上場企業が決算を発表するときに出す、成績のまとめの資料。会社のホームページや取引所のサイトで、誰でも見られます。",
    },
    {
      type: "text",
      text: "多くの上場企業は、1年分の決算に加えて、3か月ごとにも成績を発表しています（**四半期決算**）。",
    },

    { type: "heading", text: "損益計算書：どれだけ儲かった？" },
    {
      type: "term",
      term: "損益計算書",
      reading: "そんえきけいさんしょ",
      description: "一定期間の売上と、そこから費用を引いて残った儲け（利益）を表す表。**P/L**（ピーエル。英語の Profit and Loss statement の略）とも呼ばれます。",
    },
    {
      type: "table",
      caption: "架空のパン屋さんの損益計算書（1年分）",
      headers: ["項目", "金額", "意味"],
      rows: [
        ["売上高", "1,000万円", "パンを売って入ってきたお金の合計"],
        ["営業利益", "100万円", "材料費・人件費・家賃などを引いた、**本業の儲け**"],
        ["経常利益", "95万円", "本業以外（借金の利息など）も含めた儲け"],
        ["当期純利益", "60万円", "税金なども引いた、**最終的な儲け**"],
      ],
    },
    {
      type: "figure",
      caption: "1,000万円の売上から、最後に残るのは？",
      figure: {
        kind: "waterfall",
        steps: [
          { label: "売上高", from: 0, to: 1000, display: "1,000万円", tone: "accent" },
          { label: "費用など", from: 1000, to: 100, display: "−900万円", tone: "down" },
          { label: "営業利益", from: 0, to: 100, display: "100万円", tone: "up" },
          { label: "経常利益", from: 0, to: 95, display: "95万円", tone: "up" },
          { label: "当期純利益", from: 0, to: 60, display: "60万円", tone: "accent" },
        ],
      },
      point: "売上がそのまま儲けになるわけではありません。本業の儲けが営業利益、最後に残るのが当期純利益です。",
    },
    {
      type: "tsukino",
      text: "まずは「**売上高**」「**営業利益**」「**当期純利益**」の3つを見ましょう。去年より増えているか、減っているかを比べるのがポイントです。",
    },

    {
      type: "tsukino",
      text: "本物の決算書では、もっと細かい項目が並んでいます。架空の「つきのベーカリー」の損益計算書で見てみましょう。数字は上の例と同じです。",
    },
    {
      type: "statement",
      title: "損益計算書（つきのベーカリー株式会社・1年分）",
      unit: "万円",
      columns: [
        [
          { label: "売上高", value: 1000 },
          { label: "売上原価", value: 400, level: 1 },
          { label: "売上総利益", value: 600, kind: "subtotal" },
          { label: "販売費及び一般管理費", value: 500, level: 1 },
          { label: "営業利益", value: 100, kind: "subtotal" },
          { label: "営業外収益", value: 2, level: 1 },
          { label: "営業外費用", value: 7, level: 1 },
          { label: "経常利益", value: 95, kind: "subtotal" },
          { label: "特別損失", value: 5, level: 1 },
          { label: "税引前当期純利益", value: 90, kind: "subtotal" },
          { label: "法人税等", value: 30, level: 1 },
          { label: "当期純利益", value: 60, kind: "total" },
        ],
      ],
      glossary: [
        { term: "売上原価", text: "パンの材料費など、売った商品を作るのに直接かかった費用" },
        { term: "売上総利益", text: "売上高から売上原価を引いた儲け。「粗利（あらり）」とも呼ばれます" },
        { term: "販売費及び一般管理費", text: "店員の給料・家賃・広告費など、お店を運営するための費用。「販管費」と略されます" },
        { term: "営業外収益・費用", text: "本業以外の収入と費用。預金の利息や、借金の利息など" },
        { term: "特別損失", text: "その年だけの特別な損。災害で設備が壊れた、など（反対に特別な得は「特別利益」）" },
        { term: "法人税等", text: "会社の利益にかかる税金" },
      ],
      note: "項目の並びは本物の決算書と同じです。会社名と数字は架空です。",
      point: "上から順に費用を引いていくと、「◯◯利益」が5回出てきます。最後に残る当期純利益が、1年間の最終的な儲けです。",
    },
    { type: "heading", text: "貸借対照表：何を持っている？" },
    {
      type: "term",
      term: "貸借対照表",
      reading: "たいしゃくたいしょうひょう",
      description:
        "決算の日の時点で、会社が持っている財産と、そのお金をどこから集めたかを表す表。**B/S**（ビーエス。英語の Balance Sheet の略）とも呼ばれます。",
    },
    {
      type: "table",
      caption: "貸借対照表の仕組み",
      headers: ["左側：持っているもの", "右側：お金の出どころ"],
      rows: [
        ["**資産**（現金、お店、オーブン、材料など）", "**負債**：返す必要があるお金（銀行からの借金など）"],
        ["", "**純資産**：返す必要がないお金（株主が出したお金、貯めてきた利益など）"],
      ],
    },
    {
      type: "figure",
      caption: "貸借対照表は左右が釣り合う",
      figure: { kind: "balance-sheet" },
      point: "右側には、資産を「借りたお金」と「自分のお金」のどちらで用意したかが書かれています。",
    },
    {
      type: "text",
      text: "左と右の合計は必ず同じになります。つまり「**資産 ＝ 負債 ＋ 純資産**」です。純資産が多いほど、借金に頼らない安定した会社だと言えます。",
    },
    {
      type: "term",
      term: "自己資本比率",
      reading: "じこしほんひりつ",
      description:
        "資産のうち、純資産（自己資本）がどれくらいの割合かを表す数字。純資産 ÷ 資産で計算します。高いほど借金が少なく、潰れにくいとされます。",
    },

    {
      type: "statement",
      title: "貸借対照表（つきのベーカリー株式会社・決算の日の時点）",
      unit: "万円",
      columns: [
        [
          { label: "資産の部", kind: "section" },
          { label: "流動資産", kind: "section", level: 1 },
          { label: "現金及び預金", value: 300, level: 2 },
          { label: "売掛金", value: 50, level: 2 },
          { label: "棚卸資産", value: 30, level: 2 },
          { label: "流動資産合計", value: 380, level: 1, kind: "subtotal" },
          { label: "固定資産", kind: "section", level: 1 },
          { label: "建物・設備", value: 400, level: 2 },
          { label: "差入保証金", value: 20, level: 2 },
          { label: "固定資産合計", value: 420, level: 1, kind: "subtotal" },
          { label: "資産合計", value: 800, kind: "total" },
        ],
        [
          { label: "負債の部", kind: "section" },
          { label: "流動負債", kind: "section", level: 1 },
          { label: "買掛金", value: 40, level: 2 },
          { label: "短期借入金", value: 60, level: 2 },
          { label: "流動負債合計", value: 100, level: 1, kind: "subtotal" },
          { label: "固定負債", kind: "section", level: 1 },
          { label: "長期借入金", value: 200, level: 2 },
          { label: "固定負債合計", value: 200, level: 1, kind: "subtotal" },
          { label: "負債合計", value: 300, kind: "subtotal" },
          { label: "純資産の部", kind: "section" },
          { label: "資本金", value: 300, level: 1 },
          { label: "利益剰余金", value: 200, level: 1 },
          { label: "純資産合計", value: 500, kind: "subtotal" },
          { label: "負債純資産合計", value: 800, kind: "total" },
        ],
      ],
      glossary: [
        { term: "流動資産", text: "1年以内に現金になる財産。現金、売掛金、在庫など" },
        { term: "売掛金", text: "商品を売ったけれど、まだ受け取っていない代金" },
        { term: "棚卸資産", text: "まだ売れていない商品や材料（在庫）" },
        { term: "固定資産", text: "長く使い続ける財産。お店の建物やオーブンなど" },
        { term: "差入保証金", text: "お店を借りるときに大家さんに預けたお金（敷金など）" },
        { term: "流動負債・固定負債", text: "1年以内に払う・返すものと、1年より先に返す借金" },
        { term: "買掛金", text: "材料を買ったけれど、まだ払っていない代金" },
        { term: "資本金", text: "株主が出したお金" },
        { term: "利益剰余金", text: "これまでの利益のうち、配当などに使わずに会社に貯めてきた分" },
      ],
      note: "項目の並びは本物の決算書と同じです。会社名と数字は架空です。この例の自己資本比率は、純資産500 ÷ 資産800 ＝ 62.5% です。",
      point: "左の「資産合計」と右の「負債純資産合計」は、どちらも800万円。ぴったり釣り合っています。",
    },
    {
      type: "text",
      text: "本物の決算書は、上場企業なら会社のホームページの「**IR情報**」にある決算短信で、誰でも見られます。IRは Investor Relations の略で、投資家向けの情報という意味です。最初は、ここで見た項目の名前を探しながら読んでみましょう。",
    },
    { type: "heading", text: "株価は「予想」との比較でも動く" },
    {
      type: "tsukino",
      text: "多くの会社は、決算と一緒に「来年はこれくらい儲かりそうです」という**業績予想**も発表します。株価は、結果がこの予想や投資家の期待を上回ったか、下回ったかでも大きく動くんですよ。",
    },
    {
      type: "list",
      items: [
        "この他に、お金の出入りを表す**キャッシュフロー計算書**もあります。慣れてきたら見てみましょう",
        "数字は1回だけでなく、何年分か並べて変化を見るのが大切です",
      ],
    },

    {
      type: "summary",
      items: [
        "**決算**は会社の成績をまとめること。上場企業は**決算短信**で発表する",
        "**損益計算書**は、売上と利益（もうけ）を表す表",
        "営業利益は本業の儲け、当期純利益は最終的な儲け",
        "**貸借対照表**は、資産・負債・純資産を表す表。資産 ＝ 負債 ＋ 純資産",
        "株価は、業績が予想や期待を上回ったかどうかでも動く",
      ],
    },
  ],
  quiz: [
    {
      question: "売上と利益（もうけ）を表す決算書は？",
      choices: ["貸借対照表", "損益計算書", "株主名簿", "板"],
      answer: 1,
      explanation: "**損益計算書**（P/L）は、一定期間の売上と利益を表します。",
    },
    {
      question: "会社の「本業の儲け」を表す利益は？",
      choices: ["売上高", "当期純利益", "営業利益", "純資産"],
      answer: 2,
      explanation: "売上から材料費や人件費などを引いた**営業利益**が、本業の儲けです。",
    },
    {
      question: "貸借対照表で、必ず成り立つ関係は？",
      choices: [
        "資産 ＝ 負債 ＋ 純資産",
        "売上高 ＝ 営業利益",
        "負債 ＝ 資産 ＋ 純資産",
        "純資産 ＝ 売上高 × 2",
      ],
      answer: 0,
      explanation: "左側の**資産**と、右側の**負債＋純資産**の合計は必ず同じになります。",
    },
    {
      question: "貸借対照表で、銀行からの借金のように「返す必要があるお金」は？",
      choices: ["純資産", "売上高", "配当", "負債"],
      answer: 3,
      explanation: "返す必要があるお金は**負債**、返す必要がないお金は純資産です。",
    },
    {
      question: "上場企業が決算を発表するときに出す、成績のまとめの資料は？",
      choices: ["決算短信", "株券", "目論見書", "取引報告書"],
      answer: 0,
      explanation: "**決算短信**は会社のホームページなどで、誰でも見られます。",
    },
  ],
  certificate: {
    company: "ふくろう文具株式会社",
    companyEn: "FUKURO STATIONERY CO.",
    code: "TK11",
    emoji: "📒",
    color: "#4f6b3a",
    flavor: "成績表は、会社からのお手紙です。",
  },
};
