import type { Metadata } from "next";
import { CollectionGrid } from "@/components/CollectionGrid";
import { SITE_NAME, baseOpenGraph } from "@/lib/site";

const description = "つきの。株式講座の確認テストに合格して集めた、架空の会社の株券カードの一覧です。全24枚を集めましょう。";

export const metadata: Metadata = {
  title: "株券コレクション",
  description,
  alternates: { canonical: "/collection" },
  // このページ専用の画像はないので、サイト共通の共有画像を使う
  openGraph: {
    ...baseOpenGraph,
    type: "website",
    url: "/collection",
    title: "株券コレクション",
    description,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: { card: "summary_large_image", title: "株券コレクション", description, images: ["/opengraph-image"] },
};

export default function CollectionPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
      <p className="font-mono text-xs tracking-[0.3em] text-amber">CERTIFICATE COLLECTION</p>
      <h1 className="mt-2 font-dot text-3xl">株券コレクション</h1>
      <p className="mt-2 text-muted">
        記事の確認テストに合格すると、その記事の会社の株券カードが発行されます。会社は全て架空です。
      </p>
      <div className="mt-8">
        <CollectionGrid />
      </div>
    </div>
  );
}
