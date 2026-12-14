import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BeforeAfterTabs from "@/components/BeforeAfterTabs";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import ProcessCard from "@/components/ProcessCard";
import RoomsCollage from "@/components/RoomsCollage";
import ServiceArea from "@/components/ServiceArea";
import Showreel from "@/components/Showreel";
import Testimonials from "@/components/Testimonials";
import Values from "@/components/Values";
import WhatWeDo from "@/components/WhatWeDo";
import InView from "@/components/motion/InView";
import LitStatement from "@/components/motion/LitStatement";
import RollingNumber from "@/components/motion/RollingNumber";
import StepInside from "@/components/motion/StepInside";
import TwoTone from "@/components/motion/TwoTone";
import { faqLd, OG, pageMeta } from "@/lib/seo";
import { FAQ, REEL, SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: `Home Remodeling in Atlanta, GA | ${SITE.name}`,
  absoluteTitle: true,
  description:
    "Family-owned contractor remodeling kitchens, bathrooms, basements and decks in Atlanta, North & South Georgia. See real projects. Free estimates.",
  path: "/",
  keywords: ["kitchen remodeling Atlanta", "bathroom remodeling Atlanta", "basement finishing Atlanta", "deck builder Atlanta", "home remodeling contractor near me"],
  image: OG.home,
});

function Hero() {
  return (
    <section className="relative flex h-[100svh] min-h-[38rem] items-end overflow-hidden text-cream">
      <div className="hero-zoom absolute inset-0">
        <Image
          src="/images/hero/deck-house-forest.jpg"
          alt="A wooden deck with railings behind a shingled house, facing a forest"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      {/* The photo is bright: darken the left (text side), the bottom and the top (header). */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/5" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/55" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24">
        <h1 className="lux-label lux-fade text-stone" style={{ animationDelay: "0.2s" }}>
          Home remodeling in Atlanta &amp; across Georgia
        </h1>
        <p className="mt-5 font-display text-[3.2rem] font-normal leading-[1.02] sm:text-[5.8rem]">
          <span className="lux-line">
            <span style={{ animationDelay: "0.35s" }}>Transform your home,</span>
          </span>
          <span className="lux-line">
            <em className="text-stone" style={{ animationDelay: "0.55s" }}>
              built with care.
            </em>
          </span>
        </p>
        <p className="lux-fade mt-6 max-w-lg leading-relaxed text-cream/85" style={{ animationDelay: "0.8s" }}>
          Kitchens, bathrooms, basements and decks by a family business that treats your home like our own.
        </p>
        <div className="lux-fade mt-10 flex flex-wrap items-center gap-6" style={{ animationDelay: "0.95s" }}>
          <Link href="/contact/" className="btn btn-red lux-shine">
            Get a free estimate
          </Link>
          <Link href="/portfolio/" className="tap lux-label border-b border-current pb-1">
            See our work
          </Link>
        </div>
        {/* Trust line: only facts that are already confirmed (real reviews, family business, free estimates). */}
        <a
          href="#reviews"
          className="lux-fade mt-8 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-cream/85 transition-colors hover:text-cream"
          style={{ animationDelay: "1.1s" }}
        >
          <span className="flex gap-0.5 text-[#f4b400]" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
              </svg>
            ))}
          </span>
          {/* Google "G": the stars are Google reviews (no count, per the owner) */}
          <svg width="18" height="18" viewBox="0 0 48 48" role="img" aria-label="5-star rating on Google" className="-ml-0.5">
            <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.6 13.2l7.8 6.1C12.3 13.6 17.6 9.5 24 9.5z" />
            <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.5 5.8c4.4-4 6.8-10 6.8-17.2z" />
            <path fill="#FBBC05" d="M10.4 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6.1C1 16.5 0 20.1 0 24s1 7.5 2.6 10.8l7.8-6.1z" />
            <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.4 0-11.7-4.1-13.6-9.8l-7.8 6.1C6.6 42.6 14.6 48 24 48z" />
          </svg>
          <span>
            <span className="text-cream/50">· </span><span className="whitespace-nowrap">Family-owned</span><span className="text-cream/50"> · </span><span className="whitespace-nowrap">Free estimates</span>
          </span>
        </a>
      </div>
      <div className="lux-cue absolute bottom-6 right-10 hidden h-14 w-px bg-white/60 sm:block" />
    </section>
  );
}

const STATS: [number, string, string][] = [
  [100, "%", "of projects finished"],
  [6, "", "services under one roof"],
  [3, "", "regions of Georgia"],
  [2, "", "generations of family"],
];

export default function Home() {
  return (
    <>
      <JsonLd data={faqLd(FAQ)} />
      <Header overlay />
      <Hero />

      {/* Who we are, in one sentence that lights up as you scroll */}
      <section className="mx-auto max-w-5xl px-5 pb-4 pt-16 text-center sm:pb-6 sm:pt-24">
        <p className="lux-label text-muted">Who we are</p>
        <div className="mt-6 sm:mt-10">
          <LitStatement text="We remodel kitchens, bathrooms and basements and build decks across Georgia, with the pride of a family business." accentWords={3} />
        </div>
      </section>

      {/* Showreel, right under the top of the page */}
      <section className="mx-auto max-w-7xl px-3 pb-16 pt-6 sm:px-8 sm:pb-24 sm:pt-10">
        <Showreel slides={REEL} label="Our work 2026" />
      </section>

      {/* Four rooms: a framed photo grows to fill the screen, then changes room by room */}
      <StepInside
        rooms={[
          {
            src: "/images/kitchens/walnut-waterfall-island.jpg",
            alt: "A walnut kitchen with a marble waterfall island",
            eyebrow: "Kitchens",
            title: "Cook in",
            accent: "style.",
            text: "Custom cabinets, stone islands and lighting that make it the heart of the home.",
            href: "/services/kitchen-remodeling/",
          },
          {
            src: "/images/bathrooms/black-vanity-marble.jpg",
            alt: "A black double vanity with a lit mirror beside a marble walk-in shower",
            eyebrow: "Bathrooms",
            title: "Relax in",
            accent: "comfort.",
            text: "Walk-in showers, freestanding tubs and tile work done with precision.",
            href: "/services/bathroom-remodeling/",
          },
          {
            src: "/images/basements/media-room-green-ceiling.jpg",
            alt: "A finished basement room with dark walls and a green-lit tray ceiling",
            eyebrow: "Basements",
            title: "More room",
            accent: "to live.",
            text: "Bars, media rooms and home spas below your feet.",
            href: "/services/basement-finishing/",
          },
          {
            src: "/images/basements/sauna-red-lighting.jpg",
            alt: "A finished basement spa with an infrared sauna and red-lit ceiling",
            eyebrow: "Home spa",
            title: "Unwind",
            accent: "at home.",
            text: "Saunas, lighting and finishes that turn a basement into your own retreat.",
            href: "/services/basement-finishing/",
          },
        ]}
      />

      {/* Numbers that roll like an odometer */}
      <section className="border-b border-line">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 px-5 py-10 sm:py-14 lg:grid-cols-4">
          {STATS.map(([value, suffix, text], i) => (
            <InView key={text} delay={i * 120} className="lux-rise px-2 py-4 text-center">
              <dd className="font-display text-5xl sm:text-7xl">
                <RollingNumber value={value} suffix={suffix} delay={i * 150} />
              </dd>
              <dt className="lux-label mt-2 text-muted">{text}</dt>
            </InView>
          ))}
        </dl>
      </section>

      <RoomsCollage />


      <WhatWeDo />

      {/* Before and after: real pairs with a drag-to-compare slider */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <InView className="lux-rise">
          <p className="lux-label text-muted">Before &amp; after</p>
          <h2 className="mt-5 font-display text-5xl leading-[1.05] sm:text-6xl">
            Same home, <em>new life.</em>
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-muted">
            Real projects, photographed before we started and after we finished. Pick a project, then drag the handle to compare.
          </p>
          <div className="lux-grow mt-8 h-px w-16 bg-ink" />
        </InView>
        <InView className="lux-rise">
          <BeforeAfterTabs />
        </InView>
      </section>

      <Values />

      {/* How it works: a project timeline card (after kovsk.com) */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <InView className="lux-rise flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="lux-label text-muted">How it works</p>
            <TwoTone first="Four simple steps." second="Zero surprises." className="mt-5 text-5xl sm:text-6xl" />
          </div>
          <a href={SITE.phones[0].href} className="tap lux-label border-b border-ink pb-1">
            Call {SITE.phones[0].label} to start
          </a>
        </InView>
        <InView className="lux-rise mt-10 sm:mt-14">
          <ProcessCard />
        </InView>
      </section>

      <Testimonials />
      <ServiceArea />
      <Faq />
      <CtaBand />
    </>
  );
}
