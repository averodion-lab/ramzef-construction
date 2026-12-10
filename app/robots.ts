import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

/** robots.txt: crawling is allowed (so search engines can also read the
 *  noindex tag on the preview); the design-ideas preview is kept out. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/design-ideas/", "/review/"] }],
    sitemap: abs("/sitemap.xml"),
  };
}
