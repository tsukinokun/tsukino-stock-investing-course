import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** 検索エンジンのクローラー向けの案内（/robots.txt） */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
