/** サイト全体の基本情報（SEO・SNS共有で使う） */

export const SITE_NAME = "つきの。株式講座";

export const SITE_DESCRIPTION =
  "つきの。先生と一緒に、株式の基本を一歩ずつ学べる無料の講座サイト。株・上場・NISA・PER・ローソク足・分散投資まで、全24記事を会話形式で解説。確認テストに合格すると株券カードが集まります。";

/**
 * 公開URL。
 * 1. 環境変数 NEXT_PUBLIC_SITE_URL があればそれ（独自ドメインを使うとき用）
 * 2. Vercel では本番ドメイン（VERCEL_PROJECT_PRODUCTION_URL は Vercel が自動で設定する）
 * 3. どちらもなければローカル開発用
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

/** SNS共有用の共通設定（ページごとの openGraph はこれに上書きして使う） */
export const baseOpenGraph = {
  siteName: SITE_NAME,
  locale: "ja_JP",
} as const;

/** JSON-LD を <script> に安全に埋め込むための文字列化 */
export function jsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
