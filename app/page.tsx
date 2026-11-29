import Image from "next/image";
import Link from "next/link";
import BeforeAfter from "@/components/BeforeAfter";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import FeaturedProject from "@/components/FeaturedProject";
import Header from "@/components/Header";
import ProcessCard from "@/components/ProcessCard";
import RoomsCollage from "@/components/RoomsCollage";
import ServiceArea from "@/components/ServiceArea";
import ServiceCards from "@/components/ServiceCards";
import Showreel from "@/components/Showreel";
import Testimonials from "@/components/Testimonials";
import Values from "@/components/Values";
import InView from "@/components/motion/InView";
import LitStatement from "@/components/motion/LitStatement";
import RollingNumber from "@/components/motion/RollingNumber";
import StepInside from "@/components/motion/StepInside";
import TwoTone from "@/components/motion/TwoTone";
import { REEL, SITE } from "@/lib/site";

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
        <p className="lux-label lux-fade text-stone" style={{ animationDelay: "0.2s" }}>
          Remodeling across Georgia
        </p>
        <h1 className="mt-5 font-display text-[3.2rem] font-normal leading-[1.02] sm:text-[5.8rem]">
          <span className="lux-line">
            <span style={{ animationDelay: "0.35s" }}>Transform your home,</span>
          </span>
          <span className="lux-line">
            <em className="text-brick-light" style={{ animationDelay: "0.55s" }}>
              built with care.
            </em>
          </span>
        </h1>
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
      <Header overlay />
      <Hero />

      {/* Showreel, right under the top of the page */}
      <section className="mx-auto max-w-7xl px-3 pt-6 sm:px-8 sm:pt-10">
        <Showreel slides={REEL} label="Our work 2026" />
      </section>

      {/* Who we are, in one sentence that lights up as you scroll */}
      <section className="mx-auto max-w-5xl px-5 py-16 text-center sm:py-24">
        <p className="lux-label text-brick">Who we are</p>
        <div className="mt-6 sm:mt-10">
          <LitStatement text="We remodel kitchens, bathrooms and basements and build decks across Georgia, with the pride of a family business." accentWords={3} />
        </div>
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
            href: "/services/#kitchens",
          },
          {
            src: "/images/bathrooms/black-vanity-marble.jpg",
            alt: "A black double vanity with a lit mirror beside a marble walk-in shower",
            eyebrow: "Bathrooms",
            title: "Relax in",
            accent: "comfort.",
            text: "Walk-in showers, freestanding tubs and tile work done with precision.",
            href: "/services/#bathrooms",
          },
          {
            src: "/images/basements/media-room-green-ceiling.jpg",
            alt: "A finished basement room with dark walls and a green-lit tray ceiling",
            eyebrow: "Basements",
            title: "More room",
            accent: "to live.",
            text: "Bars, media rooms and home spas below your feet.",
            href: "/services/#basements",
          },
          {
            src: "/images/basements/sauna-red-lighting.jpg",
            alt: "A finished basement spa with an infrared sauna and red-lit ceiling",
            eyebrow: "Home spa",
            title: "Unwind",
            accent: "at home.",
            text: "Saunas, lighting and finishes that turn a basement into your own retreat.",
            href: "/services/#basements",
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

      <FeaturedProject />

      <ServiceCards />

      {/* Before and after */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <InView className="lux-rise">
          <p className="lux-label text-brick">Before &amp; after</p>
          <h2 className="mt-5 font-display text-5xl leading-[1.05] sm:text-6xl">
            Same house, <em>new life.</em>
          </h2>
          <p className="mt-5 leading-relaxed text-muted">
            A full exterior repaint, new garage doors and fresh trim. Drag the handle to see the difference.
          </p>
          <div className="lux-grow mt-8 h-px w-16 bg-brick" />
        </InView>
        <InView className="lux-clip">
          <BeforeAfter
            before="/images/exterior/before-house.jpg"
            after="/images/exterior/after-house.jpg"
            alt="a two-story home with a garage"
            className="aspect-[4/5] sm:aspect-[4/3]"
          />
        </InView>
      </section>

      <Values />

      {/* How it works: a project timeline card (after kovsk.com) */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <InView className="lux-rise flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="lux-label text-brick">How it works</p>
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
