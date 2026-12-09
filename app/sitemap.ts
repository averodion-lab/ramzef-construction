import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";
import { POSTS, postUrl } from "@/lib/blog";
import { SERVICES, serviceUrl } from "@/lib/site";

export const dynamic = "force-static";

/** sitemap.xml: every public page (not the design-ideas preview). */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number, "weekly" | "monthly" | "yearly"][] = [
    ["/", 1, "weekly"],
    ["/services/", 0.9, "monthly"],
    ...SERVICES.map((s) => [serviceUrl(s), 0.9, "monthly"] as [string, number, "monthly"]),
    ["/portfolio/", 0.9, "weekly"],
    ["/about/", 0.7, "monthly"],
    ["/blog/", 0.7, "weekly"],
    ...POSTS.map((p) => [postUrl(p), 0.6, "yearly"] as [string, number, "yearly"]),
    ["/contact/", 0.8, "yearly"],
    ["/privacy/", 0.2, "yearly"],
  ];
  return pages.map(([path, priority, changeFrequency]) => ({ url: abs(path), lastModified: now, changeFrequency, priority }));
}
