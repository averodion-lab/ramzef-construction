import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import InView from "./motion/InView";
import { photo, SITE } from "@/lib/site";

function Room({ n, plain, accent, text, href }: { n: string; plain: string; accent: string; text: string; href: string }) {
  return (
    <InView className="lux-rise">
      <p className="text-xs text-muted">({n})</p>
      <h3 className="mt-2 font-display text-[1.7rem] leading-tight sm:text-4xl lg:mt-3">
        {plain} <em>{accent}</em>
      </h3>
      <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm lg:mt-3">{text}</p>
      <Link href={href} className="tap lux-label mt-4 inline-block border-b border-ink pb-1 text-[0.62rem]">
        See projects
      </Link>
    </InView>
  );
}

/* Position in the fan, centre outwards (after kovsk.com's hero cards): each
   step out tilts 5° more, sits lower and is a little smaller. */
const RING = [
  { r: 0, y: 0, s: 1 },
  { r: 5, y: 5, s: 0.9 },
  { r: 10, y: 13, s: 0.82 },
  { r: 15, y: 24, s: 0.76 },
  { r: 20, y: 36, s: 0.7 },
];

/** "Every room of your home": the room photos as a fan of tilted portrait
 *  cards that spreads out from the centre when it scrolls into view (after
 *  kovsk.com's hero), with the four rooms and their lines underneath. */
export default function RoomsCollage() {
  // Left to right; the middle one is in front. Phones show the middle five.
  const cards = [
    { ...photo("basements", "sauna-red-lighting"), href: "/portfolio/?room=basements" },
    { ...photo("interiors", "open-plan-living"), href: "/portfolio/?room=interiors" },
    { ...photo("outdoor", "composite-deck-steps"), href: "/portfolio/?room=outdoor" },
    { ...photo("kitchens", "black-shaker-kitchen"), href: "/portfolio/?room=kitchens" },
    { ...photo("kitchens", "white-kitchen-navy-island"), href: "/portfolio/?room=kitchens" },
    { ...photo("bathrooms", "freestanding-tub-window"), href: "/portfolio/?room=bathrooms" },
    { ...photo("basements", "media-room-green-ceiling"), href: "/portfolio/?room=basements" },
    { ...photo("bathrooms", "soaking-tub-black-fixtures"), href: "/portfolio/?room=bathrooms" },
    { ...photo("outdoor", "two-story-deck-framing"), href: "/portfolio/?room=outdoor" },
  ];
  const mid = (cards.length - 1) / 2;

  return (
    <section className="overflow-hidden pb-14 pt-16 sm:pb-20 sm:pt-24">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-5 px-5 sm:gap-8 sm:px-8">
        <InView className="lux-rise">
          <p className="lux-label text-muted">Room by room</p>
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

      <InView className="fan relative mx-auto mt-12 max-w-7xl sm:mt-16">
        {cards.map((c, i) => {
          const off = i - mid;
          const d = Math.abs(off);
          const ring = RING[d];
          const dir = Math.sign(off);
          return (
            <div
              key={c.src}
              className={`fan-card ${d >= 3 ? "max-sm:hidden" : ""}`}
              style={
                {
                  "--x": off,
                  "--r": `${dir * ring.r}deg`,
                  "--y": `${ring.y}%`,
                  "--s": ring.s,
                  "--o": d,
                  zIndex: 10 - d,
                } as CSSProperties
              }
            >
              <Link href={c.href} className="fan-lift relative block h-full w-full overflow-hidden rounded-2xl bg-sand" aria-label={c.alt}>
                <Image src={c.src} alt={c.alt} fill sizes="(min-width:640px) 13vw, 30vw" className="object-cover" />
              </Link>
            </div>
          );
        })}

        {/* Two real facts floating over the cards, like kovsk's stat chips. */}
        <div className="fan-chip left-[6%] top-[12%] hidden sm:flex" style={{ "--o": 5 } as CSSProperties}>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#f5b301]" aria-hidden="true">
            ★
          </span>
          <span>
            <span className="block text-xs text-cream/65">Google reviews</span>
            <span className="block font-display text-2xl leading-tight">{SITE.googleReviewCount} × five stars</span>
          </span>
        </div>
        <div className="fan-chip right-[6%] top-[48%] hidden sm:flex" style={{ "--o": 6 } as CSSProperties}>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 11 12 4l9 7M5 10v10h14V10M10 20v-5h4v5" />
            </svg>
          </span>
          <span>
            <span className="block text-xs text-cream/65">Family-owned</span>
            <span className="block font-display text-2xl leading-tight">Canton, Georgia</span>
          </span>
        </div>
      </InView>

      <div className="mx-auto mt-12 grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-5 sm:mt-16 sm:px-8 lg:grid-cols-4 lg:gap-x-10">
        <Room n="01" plain="Kitchens" accent="to gather in." text="Islands, stone counters and custom cabinets." href="/portfolio/?room=kitchens" />
        <Room n="02" plain="Bathrooms" accent="to unwind." text="Walk-in showers, freestanding tubs, tile and glass." href="/portfolio/?room=bathrooms" />
        <Room n="03" plain="Basements" accent="to live in." text="Bars, media rooms and a home spa with a sauna." href="/portfolio/?room=basements" />
        <Room n="04" plain="Decks" accent="to step out on." text="Decks, screened porches and railings, built to last." href="/portfolio/?room=outdoor" />
      </div>
    </section>
  );
}
