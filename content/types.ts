/**
 * 記事・クイズ・株券カードのデータ型。
 * 文章中の **太字** は強調表示になります。
 */

export type Block =
  /** つきの。先生のセリフ */
  | { type: "tsukino"; text: string }
  /** 生徒（読者）のセリフ */
  | { type: "student"; text: string }
  /** 小見出し */
  | { type: "heading"; text: string }
  /** ふつうの説明文 */
  | { type: "text"; text: string }
  /** 用語ボックス */
  | {
      type: "term";
      term: string;
      reading?: string;
      /** 略称のとき、何の略か（例：Price Earnings Ratio） */
      fullName?: string;
      description: string;
    }
  /** 計算例や比較の表 */
  | { type: "table"; caption?: string; headers: string[]; rows: string[][] }
  /** 箇条書き（注意点など） */
  | { type: "list"; items: string[] }
  /** 記事の最後のまとめ */
  | { type: "summary"; items: string[] }
  /** 陽線・陰線の各部の名前を説明する図 */
  | { type: "candle-anatomy" }
  /** 架空データのローソク足チャート */
  | ChartBlock
  /** 仕組みや計算を説明する図解 */
  | FigureBlock
  /** 本物の形式に合わせた決算書の例 */
  | StatementBlock;

export type StatementRow = {
  label: string;
  /** 金額（区分の見出しのときは省略） */
  value?: number;
  /** 字下げの深さ */
  level?: 0 | 1 | 2;
  /** section＝区分の見出し、subtotal＝小計、total＝合計 */
  kind?: "section" | "subtotal" | "total";
};

export type StatementBlock = {
  type: "statement";
  title: string;
  /** 金額の単位（例：万円） */
  unit: string;
  /** 1列なら縦に1つ、2列なら PC では左右に並べる（貸借対照表） */
  columns: StatementRow[][];
  /** 表に出てくる項目の説明 */
  glossary?: { term: string; text: string }[];
  note?: string;
  point?: string;
};

/** 図の色の意味：accent＝主役・強調、up＝買い・増える、down＝売り・減る */
export type Tone = "default" | "accent" | "up" | "down";

export type BarGroup = {
  title?: string;
  items: { label: string; value: number; display: string; tone?: Tone }[];
  /** 基準線（例：PBR 1倍のライン） */
  refLine?: { value: number; label: string };
};

export type FigureSpec =
  /** 注文の流れ（買い手・売り手 → 証券会社 → 取引所） */
  | { kind: "order-flow" }
  /** 横棒グラフの比較（負の値があれば0を中央にする） */
  | { kind: "bars"; groups: BarGroup[] }
  /** 権利付最終日から権利確定日までのカレンダー */
  | { kind: "rights-timeline" }
  /** 需要と供給の天秤 */
  | { kind: "supply-demand" }
  /** NISAの2つの枠と生涯の上限 */
  | { kind: "nisa-frames" }
  /** 板（値段ごとの売り・買いの注文） */
  | {
      kind: "order-book";
      rows: { sell?: number; price: number; buy?: number }[];
      /** 成行で買ったときに約定する値段 */
      marketBuyAt: number;
    }
  /** 階段図（from から to までの棒を並べる） */
  | { kind: "waterfall"; steps: { label: string; from: number; to: number; display: string; tone?: Tone }[] }
  /** 貸借対照表の箱 */
  | { kind: "balance-sheet" }
  /** 株価を「1年分の利益」の積み木で表す */
  | { kind: "per-stack"; companies: { name: string; price: number; eps: number }[] }
  /** 円安・円高（1ドルを買うのに必要な円） */
  | { kind: "fx"; from: number; to: number }
  /** 折れ線グラフ */
  | {
      kind: "line";
      xLabels: string[];
      unit: string;
      series: { name: string; tone: Tone; dashed?: boolean; values: number[] }[];
      /** 値を書き込む点（values の添字） */
      marks: number[];
    }
  /** 投資信託の仕組み */
  | { kind: "fund" };

export type FigureBlock = {
  type: "figure";
  caption: string;
  figure: FigureSpec;
  /** 図の下の補足 */
  note?: string;
  /** つきの。のワンポイント（ですます調） */
  point?: string;
};

export type Candle = {
  /** 始値 */
  o: number;
  /** 高値 */
  h: number;
  /** 安値 */
  l: number;
  /** 終値 */
  c: number;
  /** 出来高 */
  v: number;
};

export type ChartBlock = {
  type: "chart";
  caption: string;
  candles: Candle[];
  /** 重ねて描く移動平均線の日数（例：[5, 25]） */
  movingAverages?: number[];
  /** 移動平均線が2本のとき、交差した場所に GC / DC の印をつける */
  markCrosses?: boolean;
  /** 下に出来高の棒グラフを出す */
  showVolume?: boolean;
  /** 指定した日（0始まり）のローソク足の上に印をつける */
  markers?: { index: number; label: string }[];
  /** 図の下に出す補足 */
  note?: string;
};

export type Question = {
  question: string;
  /** 選択肢は4つ */
  choices: [string, string, string, string];
  /** 正解の選択肢の番号（0〜3） */
  answer: 0 | 1 | 2 | 3;
  explanation: string;
};

/** 合格するともらえる、架空の会社の株券カード */
export type Certificate = {
  company: string;
  /** 英字の会社名（カードの飾り） */
  companyEn: string;
  /** 架空の証券コード */
  code: string;
  emoji: string;
  /** カードのテーマ色 */
  color: string;
  /** カード裏のひとこと */
  flavor: string;
};

export type Lesson = {
  slug: string;
  chapter: number;
  /** 章の中での番号 */
  number: number;
  title: string;
  /** 一覧に出す短い説明 */
  summary: string;
  blocks: Block[];
  quiz: Question[];
  certificate: Certificate;
};

export type Chapter = {
  number: number;
  title: string;
  description: string;
  /** まだ記事がない章は「近日上場予定」として表示 */
  topics?: string[];
};
