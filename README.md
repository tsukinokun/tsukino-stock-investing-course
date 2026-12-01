<p align="center">
  <img src="app/icon.png" width="96" alt="つきの。" />
</p>

<h1 align="center">つきの。株式講座</h1>

<p align="center">
  つきの。先生と一緒に、株式の基本を一歩ずつ学ぶ講座サイト。<br />
  記事を読んで、確認テストに合格して、架空の会社の株券カードを集めよう。
</p>

---

## 特徴

- **つきの。先生との会話形式**：先生と生徒の吹き出しで、株式の言葉を一つずつ解説します
- **確認テストとコレクション**：各記事の最後に4択5問のクイズ。4問以上正解で合格し、その記事の会社の**株券カード**がもらえます（会社は全て架空です）
- **証券取引所の雰囲気**：電光掲示板風のデザインと、講座の言葉が流れるティッカーテープ
- **ライト／ダークモード**：OSの設定に合わせて表示し、ヘッダーのボタンで切り替えもできます
- **チャートの図**：ローソク足・移動平均線・出来高を、架空データの図で説明します
- **スマホ対応**

## カリキュラム（全6章・24記事）

| 章 | 記事 |
|---|---|
| 第1章 株式のことば | 株式と株主／株式会社と上場／証券取引所と証券会社／株価と時価総額／配当と株主優待／値上がり・値下がりとリスク |
| 第2章 始める準備 | 証券口座／NISAと税金／株の買い方と単元株／注文の種類と板 |
| 第3章 会社を調べる | 決算書の超入門／PER／PBR／ROEと配当利回り |
| 第4章 チャートを読む | ローソク足／移動平均線とトレンド／出来高 |
| 第5章 戦略とリスク管理 | 分散投資／長期・積立投資／投資信託とETF／投資の心理と失敗パターン |
| 第6章 ステップアップ | 金利・為替と株価／米国株の基礎／信用取引のリスク |

## 使っている技術

- [Next.js](https://nextjs.org) 16（App Router、Cache Components）
- React 19 / TypeScript
- Tailwind CSS 4
- フォント：DotGothic16（見出し）、Noto Sans JP（本文）、Geist Mono（数字）

## ローカルで動かす

Node.js 20.9 以上が必要です。

```bash
npm install
npm run dev
```

ブラウザで http://localhost:3000 を開きます。

| コマンド | 内容 |
|---|---|
| `npm run dev` | 開発サーバーを起動 |
| `npm run build` | 本番用にビルド |
| `npm run start` | ビルドしたサイトを起動 |
| `npm run lint` | ESLint でコードをチェック |

## フォルダ構成

```
app/
  page.tsx                  トップページ（あいさつ・進捗・講座一覧）
  lessons/[slug]/           記事ページと記事ごとのSNS共有画像（全記事をビルド時に生成）
  collection/page.tsx       株券コレクション
  layout.tsx                ヘッダー・ティッカー・フッター・テーマ切り替え
  globals.css               ライト／ダークの色の定義
  opengraph-image.tsx       サイト全体のSNS共有画像
  sitemap.ts, robots.ts     サイトマップと robots.txt
  favicon.ico, icon.png, apple-icon.png   ファビコン
components/
  LessonBody.tsx            記事本文（吹き出し・用語・表・まとめ・図）
  Quiz.tsx                  確認テスト
  StockCertificate.tsx      株券カード
  RichText.tsx              **太字** と、文ごとの自動改行
  charts/                   ローソク足チャートなどの図（SVG）
  ProgressProvider.tsx      学習の進み具合の共有
content/
  lessons/ch1-01-*.ts …     記事データ（1記事1ファイル）
  lessons/index.ts          記事の一覧と順番
  chapters.ts               章の名前と説明
  types.ts                  記事・クイズ・株券カードの型
  chartData.ts              図に使う架空データの生成
lib/
  progress/                 進み具合の保存（今はブラウザの localStorage）
  theme.ts                  テーマの保存と読み込み
  site.ts                   サイト名・説明文・公開URL
  og.tsx                    SNS共有画像の共通部品
public/images/tsukino.webp  つきの。のイラスト
assets/og/                  SNS共有画像用のイラスト（ビルド時にだけ使う）
```

## 記事を追加する

1. `content/lessons/` に、既存の記事をまねて新しいファイルを作ります（例：`ch7-01-new-topic.ts`）
2. `content/lessons/index.ts` で読み込み、`lessons` の並びに追加します
3. 新しい章を作る場合は、`content/chapters.ts` にも章を追加します

記事は次の要素（ブロック）を並べて書きます。

| `type` | 表示 |
|---|---|
| `tsukino` | つきの。先生のセリフ |
| `student` | 生徒（読者）のセリフ |
| `heading` | 小見出し |
| `text` | 説明文 |
| `term` | 用語ボックス（読み仮名つき）。略称は `fullName` に何の略かを書く |
| `table` | 表 |
| `list` | 箇条書き |
| `summary` | 「今日のまとめ」 |
| `candle-anatomy` | ローソク足の各部の説明図 |
| `chart` | ローソク足チャート（移動平均線・出来高・印を重ねられる） |
| `statement` | 本物の決算書と同じ並びの表（損益計算書・貸借対照表）。項目の説明つき |
| `figure` | 図解（`components/figures/`）。`figure.kind` で種類を選ぶ：流れ図・横棒の比較・板・階段図・積み木・折れ線など。`point` にはつきの。のワンポイント（ですます調）を書く |

図解は電光掲示板風の見た目で統一しています。色の意味は、オレンジ＝主役・強調、緑＝買い・増える、赤＝売り・減る です。

文章中の `**ここ**` は強調表示になり、「。」「！」「？」のあとは自動で改行されます。

クイズは各記事5問、選択肢は4つで、`answer` に正解の番号（0〜3）を書きます。合格するともらえる株券カードは `certificate` に書きます（証券コードは `TK01` からの連番）。

**文章の書き方**：つきの。のセリフはですます調。普段漢字で書く言葉は漢字で書きます。まだ紹介していない用語を使うときは「（第5章「投資信託とETF」で学びます）」のように紹介する記事を添え、略称は最初に出るところで何の略かを書きます。

## 学習の進み具合の保存

合格した記事と株券カードは、今はブラウザの **localStorage** に保存しています（ログイン不要。端末を変えたり、ブラウザのデータを消したりすると消えます）。

保存処理は `lib/progress/store.ts` の `ProgressStore` という窓口にまとめてあります。将来 Supabase などに移すときは、この窓口に合わせた保存処理を作り、`ProgressProvider` に渡すだけで差し替えられます。

## デプロイ

[Vercel](https://vercel.com) で公開します。このリポジトリをインポートするだけで、追加の設定や環境変数は不要です。`main` ブランチに push すると自動で再デプロイされます。

| 環境変数（任意） | 内容 |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | サイトの公開URL（例：`https://example.com`）。未設定なら Vercel の本番ドメインを自動で使います。独自ドメインを使うときなどに設定します |

## SEO・SNS共有

- **SNS共有画像**：`app/opengraph-image.tsx`（サイト全体）と `app/lessons/[slug]/opengraph-image.tsx`（記事ごと）でビルド時に生成します。X などでは大きな画像つきのカードで表示されます。文字は DotGothic16 を Google Fonts から使う文字だけ取得して描きます
- **メタデータ**：ページごとのタイトル・説明文・正規URL（canonical）を `metadata` / `generateMetadata` で設定しています。サイト名や説明文は `lib/site.ts` にまとめています
- **構造化データ（JSON-LD）**：トップは WebSite と Course、記事は Article とパンくずリスト
- **`/sitemap.xml`・`/robots.txt`**：`app/sitemap.ts`・`app/robots.ts` で全ページ分を自動生成します

## 注意事項

- このサイトは株式の仕組みを学ぶための教育コンテンツです。特定の銘柄の売買を勧めるものではなく、投資助言ではありません
- 登場する会社名・銘柄・株券・チャートのデータは全て架空のものです
- NISA・税金などの制度は変わることがあります。最新の情報は金融庁や証券会社の案内で確認してください

## クレジット

キャラクター「つきの。」のイラスト・名称の権利は つきの。 に帰属します。
