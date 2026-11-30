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
  | { type: "term"; term: string; reading?: string; description: string }
  /** 計算例や比較の表 */
  | { type: "table"; caption?: string; headers: string[]; rows: string[][] }
  /** 箇条書き（注意点など） */
  | { type: "list"; items: string[] }
  /** 記事の最後のまとめ */
  | { type: "summary"; items: string[] };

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
