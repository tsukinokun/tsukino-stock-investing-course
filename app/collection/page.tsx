import type { Metadata } from "next";
import { CollectionGrid } from "@/components/CollectionGrid";

export const metadata: Metadata = {
  title: "コレクション",
  description: "確認テストに合格して集めた株券カード。",
};

export default function CollectionPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
      <p className="font-mono text-xs tracking-[0.3em] text-amber">CERTIFICATE COLLECTION</p>
      <h1 className="mt-2 font-dot text-3xl">株券コレクション</h1>
      <p className="mt-2 text-muted">
        記事の確認テストに合格すると、その記事の会社の株券カードが発行されます。会社はすべて架空です。
      </p>
      <div className="mt-8">
        <CollectionGrid />
      </div>
    </div>
  );
}
