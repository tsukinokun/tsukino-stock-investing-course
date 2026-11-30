import type { MetadataRoute } from "next";
import { lessons } from "@/content/lessons";
import { SITE_URL } from "@/lib/site";

/** 検索エンジンに知らせるページの一覧（/sitemap.xml） */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    ...lessons.map((lesson) => ({
      url: `${SITE_URL}/lessons/${lesson.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/collection`, changeFrequency: "monthly", priority: 0.3 },
  ];
}
