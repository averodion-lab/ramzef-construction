import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";
import { POSTS, postUrl } from "@/lib/blog";
import { PHOTOS, SERVICES, serviceUrl, VIDEOS, videoUrl } from "@/lib/site";

export const dynamic = "force-static";

/** sitemap.xml: every public page (not the design-ideas preview), with the
 *  project photos (image sitemap) and the videos on their watch pages
 *  (video sitemap), so both can show up in image and video results. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number, "weekly" | "monthly" | "yearly", string[]?][] = [
    ["/", 1, "weekly"],
    ["/services/", 0.9, "monthly"],
    ...SERVICES.map(
      (s) => [serviceUrl(s), 0.9, "monthly", PHOTOS.filter((p) => p.category === s.category).map((p) => abs(p.src))] as [string, number, "monthly", string[]],
    ),
    ["/portfolio/", 0.9, "weekly", PHOTOS.map((p) => abs(p.src))],
    ["/service-areas/", 0.8, "monthly"],
    ["/project-videos/", 0.7, "monthly"],
    ["/about/", 0.7, "monthly"],
    ["/blog/", 0.7, "weekly"],
    ...POSTS.map((p) => [postUrl(p), 0.6, "yearly", [abs(p.image.src)]] as [string, number, "yearly", string[]]),
    ["/contact/", 0.8, "yearly"],
    ["/privacy/", 0.2, "yearly"],
  ];
  const watch: MetadataRoute.Sitemap = VIDEOS.map((v) => ({
    url: abs(videoUrl(v)),
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.6,
    videos: [
      {
        title: v.name,
        description: v.text,
        thumbnail_loc: abs(v.poster),
        content_loc: abs(v.src),
        duration: v.seconds,
        publication_date: `${v.date}T12:00:00-05:00`,
        family_friendly: "yes",
      },
    ],
  }));
  return [
    ...pages.map(([path, priority, changeFrequency, images]) => ({
      url: abs(path),
      lastModified: now,
      changeFrequency,
      priority,
      ...(images?.length ? { images } : {}),
    })),
    ...watch,
  ];
}
