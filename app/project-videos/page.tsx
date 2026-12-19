import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import VideoCard from "@/components/VideoCard";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { SERVICES, VIDEOS } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Remodeling Project Videos",
  description:
    "Watch real kitchen, bathroom, basement and deck projects by a family-owned remodeling company in Georgia, filmed after we finished.",
  path: "/project-videos/",
  keywords: ["remodeling videos", "kitchen remodel video", "bathroom remodel video", "deck builder video Georgia", "basement finishing video"],
  image: VIDEOS[0].poster,
});

/** All project videos, grouped by service; each links to its watch page. */
export default function ProjectVideos() {
  const groups = SERVICES.map((s) => ({ s, videos: VIDEOS.filter((v) => s.videos.includes(v.src)) })).filter((g) => g.videos.length > 0);
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Project videos", path: "/project-videos/" }])} />
      <Header overlay />
      <PageHero
        image="/images/kitchens/walnut-waterfall-island.jpg"
        eyebrow="Project videos"
        title="Walk through"
        accent="our work."
        text="Real kitchens, bathrooms, basements and decks, filmed after we finished."
      />
      {groups.map(({ s, videos }) => (
        <section key={s.slug} className="mx-auto max-w-7xl px-5 pt-14 sm:px-8 sm:pt-20">
          <h2 className="font-display text-4xl sm:text-5xl">{s.title}</h2>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {videos.map((v) => (
              <li key={v.src}>
                <VideoCard v={v} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      <div className="pb-16 sm:pb-24" />
      <CtaBand />
    </>
  );
}
