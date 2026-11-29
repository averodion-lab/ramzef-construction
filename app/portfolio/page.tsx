import type { Metadata } from "next";
import { Suspense } from "react";
import BeforeAfter from "@/components/BeforeAfter";
import CtaBand from "@/components/CtaBand";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import Showreel from "@/components/Showreel";
import InView from "@/components/motion/InView";
import { REEL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Kitchens, bathrooms, basements, decks and exteriors built and remodeled by Ramzef Construction in Georgia.",
};

export default function Portfolio() {
  return (
    <>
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
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <InView className="lux-rise">
            <p className="lux-label text-brick">Before &amp; after</p>
            <h2 className="mt-5 font-display text-5xl leading-[1.05] sm:text-6xl">
              Drag to <em>compare.</em>
            </h2>
            <p className="mt-5 leading-relaxed text-muted">A full exterior repaint, new garage doors and fresh trim on a two-story home.</p>
          </InView>
          <InView className="lux-clip">
            <BeforeAfter
              before="/images/exterior/before-house.jpg"
              after="/images/exterior/after-house.jpg"
              alt="a two-story home with a garage"
              className="aspect-[4/5] sm:aspect-[4/3]"
            />
          </InView>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-3 py-16 sm:px-8 sm:py-24">
        <InView className="lux-rise px-2 text-center">
          <p className="lux-label text-brick">Videos</p>
          <h2 className="mt-5 font-display text-5xl sm:text-6xl">
            Walk through <em>our work.</em>
          </h2>
        </InView>
        <InView className="lux-rise mt-10 sm:mt-14">
          <Showreel slides={REEL} label="Our work 2026" />
        </InView>
      </section>

      <CtaBand />
    </>
  );
}
