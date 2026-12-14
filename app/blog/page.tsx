import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import PostCard from "@/components/PostCard";
import InView from "@/components/motion/InView";
import { POSTS } from "@/lib/blog";
import { breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Remodeling Tips & Advice Blog",
  description:
    "Advice from a family remodeling company in Georgia: what adds value to your home, how to plan a remodel, and what to ask before you hire.",
  path: "/blog/",
  keywords: ["remodeling blog", "home improvement tips Georgia", "renovation advice Atlanta", "home value remodeling"],
  image: "/og/blog.jpg",
});

export default function Blog() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Blog", path: "/blog/" }])} />
      <Header overlay />
      <PageHero
        image="/images/interiors/open-plan-living.jpg"
        eyebrow="Blog"
        title="Remodeling advice,"
        accent="from the job site."
        text="What adds value to a home, how to plan a project, and what to ask before you hire."
      />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <h2 className="sr-only">Latest articles</h2>
        <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {[...POSTS].sort((a, b) => b.date.localeCompare(a.date)).map((p, i) => (
            <InView key={p.slug} delay={i * 120} className="lux-rise">
              <PostCard post={p} priority={i === 0} />
            </InView>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
