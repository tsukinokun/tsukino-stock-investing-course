import type { Metadata } from "next";
import { DotGothic16, Geist_Mono, Noto_Sans_JP } from "next/font/google";
import Link from "next/link";
import { ProgressProvider } from "@/components/ProgressProvider";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, baseOpenGraph } from "@/lib/site";
import { themeInitScript } from "@/lib/theme";
import { TickerTape } from "@/components/TickerTape";
import "./globals.css";

const dotGothic = DotGothic16({
  variable: "--font-dotgothic",
  weight: "400",
  subsets: ["latin"],
  preload: false,
});

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  preload: false,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME}｜つきの。先生と学ぶ初めての株式投資`,
    template: `%s｜${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "つきの。" }],
  creator: "つきの。",
  alternates: { canonical: "/" },
  openGraph: {
    ...baseOpenGraph,
    type: "website",
    url: "/",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className={`${dotGothic.variable} ${notoSansJP.variable} ${geistMono.variable} h-full antialiased`}
      // テーマ用スクリプトが data-theme を書き足すため、その差分は警告しない
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <ProgressProvider>
          <header className="sticky top-0 z-20 border-b border-line bg-board/95 backdrop-blur">
            <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
              <Link href="/" className="group flex items-baseline gap-2">
                <span className="font-dot text-lg whitespace-nowrap text-amber led sm:text-2xl">
                  つきの。株式講座
                </span>
                <span className="hidden font-mono text-[10px] tracking-[0.3em] text-muted sm:inline">
                  TSUKINO STOCK EXCHANGE
                </span>
              </Link>
              <nav className="flex items-center gap-1 text-xs whitespace-nowrap sm:text-sm">
                <Link
                  href="/"
                  className="rounded px-2 py-1.5 text-muted hover:bg-panel-2 hover:text-ink sm:px-3"
                >
                  講座一覧
                </Link>
                <Link
                  href="/collection"
                  className="rounded px-2 py-1.5 text-muted hover:bg-panel-2 hover:text-ink sm:px-3"
                >
                  コレクション
                </Link>
                <ThemeToggle />
              </nav>
            </div>
            <TickerTape />
          </header>

          <main className="flex-1">{children}</main>

          <footer className="border-t border-line bg-panel/60">
            <div className="mx-auto max-w-5xl space-y-2 px-4 py-6 text-xs leading-relaxed text-muted">
              <p>
                このサイトは株式の仕組みを学ぶための教育コンテンツです。特定の銘柄の売買を勧めるものではなく、投資助言ではありません。
                実際の投資は、ご自身の判断と責任で行ってください。
              </p>
              <p>
                登場する会社名・銘柄・株券は全て架空のものです。
              </p>
              <p className="font-mono">© つきの。</p>
            </div>
          </footer>
        </ProgressProvider>
      </body>
    </html>
  );
}
