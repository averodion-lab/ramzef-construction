"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import InView from "./motion/InView";
import useScrollProgress from "./motion/useScrollProgress";
import { photo } from "@/lib/site";

/** A photo that unveils from the bottom, then drifts at its own speed while
 *  scrolling, so the collage has depth. */
function DriftPhoto({
  src,
  alt,
  className = "",
  speed = 8,
  delay = 0,
  href,
}: {
  src: string;
  alt: string;
  className?: string;
  speed?: number;
  delay?: number;
  href: string;
}) {
  const [ref, p] = useScrollProgress<HTMLDivElement>();
  return (
    <div ref={ref} className={className}>
      <InView delay={delay} className="lux-clip relative h-full w-full overflow-hidden">
        <Link href={href} className="zoom-hover absolute inset-0 block" aria-label={alt}>
          <div className="absolute inset-x-0 -inset-y-[10%]" style={{ transform: `translateY(${(0.5 - p) * speed}%)` }}>
            <Image src={src} alt={alt} fill sizes="(min-width:1024px) 40vw, 50vw" className="object-cover" />
          </div>
        </Link>
      </InView>
    </div>
  );
}

function Room({ n, plain, accent, text, href }: { n: string; plain: string; accent: string; text: string; href: string }) {
  return (
    <InView className="lux-rise">
      <p className="text-xs text-brick">({n})</p>
      <h3 className="mt-2 font-display text-[1.7rem] leading-tight sm:text-4xl lg:mt-3 lg:text-5xl">
        {plain} <em>{accent}</em>
      </h3>
      <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm lg:mt-3">{text}</p>
      <Link href={href} className="tap lux-label mt-4 inline-block border-b border-ink pb-1 text-[0.62rem]">
        See projects
      </Link>
    </InView>
  );
}

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** A video in the collage: unveils like the photos, plays muted only while
 *  on screen (with reduced motion it shows the poster and controls). */
function VideoTile({ src, poster, label, className = "", delay = 0 }: { src: string; poster: string; label: string; className?: string; delay?: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.controls = true;
      return;
    }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? el.play().catch(() => {}) : el.pause()), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className={className}>
      <InView delay={delay} className="lux-clip relative h-full w-full overflow-hidden bg-coal">
        <video ref={ref} src={BASE + src} poster={BASE + poster} muted loop playsInline preload="none" aria-label={label} className="absolute inset-0 h-full w-full object-cover" />
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 pt-10 text-xs font-semibold text-cream sm:text-sm">
          <span className="lux-label block text-[0.55rem] font-normal text-stone">Video</span>
          {label}
        </span>
      </InView>
    </div>
  );
}

/** "Every room of your home": an uneven photo collage, one group per room
 *  (kitchens, bathrooms, basements, decks), each with a short line. */
export default function RoomsCollage() {
  const kitchen = photo("kitchens", "white-kitchen-navy-island");
  const kitchen2 = photo("kitchens", "black-shaker-kitchen");
  const bath = photo("bathrooms", "freestanding-tub-window");
  const bath2 = photo("bathrooms", "soaking-tub-black-fixtures");
  const base = photo("basements", "sauna-red-lighting");
  const base2 = photo("basements", "media-room-green-ceiling");
  const deck = photo("outdoor", "composite-deck-steps");
  const inside = photo("interiors", "open-plan-living");

  return (
    <section className="mx-auto max-w-7xl px-5 pb-14 pt-16 sm:px-8 sm:pb-20 sm:pt-24">
      <div className="flex flex-wrap items-end justify-between gap-5 sm:gap-8">
        <InView className="lux-rise">
          <p className="lux-label text-brick">Room by room</p>
          <h2 className="mt-6 font-display text-5xl leading-[1.02] sm:text-7xl">
            Every room
            <br />
            <em>of your home</em>
          </h2>
        </InView>
        <InView className="lux-rise max-w-sm" delay={150}>
          <p className="leading-relaxed text-muted">
            Real projects by our crew. No stock photos: every picture here is a home we built or remodeled in Georgia.
          </p>
          <Link href="/portfolio/" className="tap lux-label mt-5 inline-block border-b border-ink pb-1">
            View the portfolio ↗
          </Link>
        </InView>
      </div>

      {/* Phones: a 6-column collage. Large screens: a 12-column collage. */}
      <div className="mt-10 grid grid-cols-6 gap-3 sm:mt-14 sm:gap-4 lg:grid-cols-12 lg:gap-5">
        <DriftPhoto {...kitchen} href="/portfolio/?room=kitchens" className="col-span-3 aspect-[4/5] lg:col-span-4 lg:mt-12" speed={6} />
        <div className="col-span-3 self-center lg:col-span-3 lg:self-start lg:pt-4">
          <Room n="01" plain="Kitchens" accent="to gather in." text="Islands, stone counters and custom cabinets." href="/portfolio/?room=kitchens" />
        </div>
        <DriftPhoto {...kitchen2} href="/portfolio/?room=kitchens" className="col-span-5 col-start-2 aspect-[16/11] lg:col-span-5 lg:col-start-auto" speed={12} delay={150} />

        <DriftPhoto {...bath} href="/portfolio/?room=bathrooms" className="col-span-3 aspect-square lg:col-span-3 lg:aspect-[4/5]" speed={4} />
        <DriftPhoto {...bath2} href="/portfolio/?room=bathrooms" className="col-span-3 mt-8 aspect-square lg:col-span-3 lg:mt-16 lg:aspect-[4/5]" speed={10} delay={120} />
        <div className="col-span-3 self-center lg:col-span-3 lg:self-start lg:pt-4">
          <Room n="02" plain="Bathrooms" accent="to unwind." text="Walk-in showers, freestanding tubs, tile and glass." href="/portfolio/?room=bathrooms" />
        </div>
        <DriftPhoto {...base} href="/portfolio/?room=basements" className="col-span-3 aspect-[4/5] lg:col-span-3 lg:aspect-[4/3]" speed={7} delay={240} />

        <div className="col-span-3 self-center lg:col-span-3 lg:self-start lg:pt-4">
          <Room n="03" plain="Basements" accent="to live in." text="Bars, media rooms and a home spa with a sauna." href="/portfolio/?room=basements" />
        </div>
        <DriftPhoto {...base2} href="/portfolio/?room=basements" className="col-span-3 aspect-[4/5] lg:col-span-3 lg:aspect-[3/4]" speed={9} />
        <DriftPhoto {...deck} href="/portfolio/?room=outdoor" className="col-span-3 aspect-[3/4] lg:col-span-3 lg:aspect-[3/4]" speed={6} delay={120} />
        <VideoTile
          src="/videos/deck-night-walkthrough.mp4"
          poster="/videos/deck-night-walkthrough.jpg"
          label="Covered deck at night"
          className="col-span-3 mt-8 aspect-[3/4] lg:col-span-3 lg:mt-16 lg:aspect-[3/4]"
          delay={240}
        />

        <div className="col-span-3 self-center lg:col-span-4 lg:col-start-2 lg:pt-4">
          <Room n="04" plain="Decks" accent="to step out on." text="Decks, screened porches and railings, built to last." href="/portfolio/?room=outdoor" />
        </div>
        <DriftPhoto {...inside} href="/portfolio/?room=interiors" className="col-span-3 aspect-[4/5] lg:col-span-5 lg:col-start-7 lg:aspect-[16/10]" speed={8} delay={150} />
      </div>
    </section>
  );
}
