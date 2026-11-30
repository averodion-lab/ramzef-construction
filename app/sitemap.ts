import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";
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
    ["/contact/", 0.8, "yearly"],
    ["/privacy/", 0.2, "yearly"],
  ];
  return pages.map(([path, priority, changeFrequency]) => ({ url: abs(path), lastModified: now, changeFrequency, priority }));
}
