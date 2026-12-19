import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import BeforeAfterTabs from "@/components/BeforeAfterTabs";
import CtaBand from "@/components/CtaBand";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, OG, pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Showreel from "@/components/Showreel";
import InView from "@/components/motion/InView";
import { REEL } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Projects: Before & After Photos",
  description:
    "Real kitchens, bathrooms, basements, decks and a late-1800s home restoration by Ramzef Construction in Georgia. Before and after photos and videos.",
  path: "/portfolio/",
  keywords: ["remodeling portfolio Atlanta", "kitchen remodel photos", "bathroom before and after", "basement finishing ideas", "deck ideas Georgia"],
  image: OG.portfolio,
});

export default function Portfolio() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Portfolio", path: "/portfolio/" }])} />
      <Header overlay />
      <PageHero
        image="/images/bathrooms/marble-shower-wide.jpg"
        eyebrow="Our projects"
        title="Real homes,"
        accent="real work."
        text="Every photo here is a project by our crew. Pick a room to see more."
      />

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <Suspense fallback={<div className="h-96" />}>
          <Gallery />
        </Suspense>
      </section>

      <section className="bg-sand">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <InView className="lux-rise">
            <p className="lux-label text-muted">Before &amp; after</p>
            <h2 className="mt-5 font-display text-5xl leading-[1.05] sm:text-6xl">
              Drag to <em>compare.</em>
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted">Pick a project, then drag the handle to see it before we started and after we finished.</p>
          </InView>
          <InView className="lux-rise">
            <BeforeAfterTabs />
          </InView>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-3 py-16 sm:px-8 sm:py-24">
        <InView className="lux-rise px-2 text-center">
          <p className="lux-label text-muted">Videos</p>
          <h2 className="mt-5 font-display text-5xl sm:text-6xl">
            Walk through <em>our work.</em>
          </h2>
        </InView>
        <InView className="lux-rise mt-10 sm:mt-14">
          <Showreel slides={REEL} label="Our work 2026" />
        </InView>
        <Link href="/project-videos/" className="tap lux-label mt-10 inline-block border-b border-ink pb-1">
          Watch every project video
        </Link>
      </section>

      <CtaBand />
    </>
  );
}
