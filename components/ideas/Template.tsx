"use client";

/* A small redesign template (home page slice), built from the review with the
   new design skills: one clear hero split with a real project photo, quiet
   chrome, one accent, one radius scale, a ruler-tick signature, photographs
   leading, hover micro-motion and one entrance on load. Only used by the
   private /design-ideas/ preview page. */

import Image from "next/image";
import Link from "next/link";
import BeforeAfterTabs from "@/components/BeforeAfterTabs";
import { PAIRS } from "@/lib/before-after";
import { REVIEWS, SERVICES, serviceUrl, SITE } from "@/lib/site";

/** Signature: a thin tape-measure line with ticks, used under section labels. */
function Ruler({ light = false }: { light?: boolean }) {
  return (
    <svg width="96" height="10" viewBox="0 0 96 10" className={light ? "text-stone" : "text-brick"} aria-hidden="true">
      <path d="M0 9.5H96" stroke="currentColor" strokeWidth="1" />
      {Array.from({ length: 13 }, (_, i) => (
        <path key={i} d={`M${0.5 + i * 7.9} 9.5V${i % 4 === 0 ? 1 : 5}`} stroke="currentColor" strokeWidth="1" />
      ))}
    </svg>
  );
}

function Label({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <div>
      <p className={`lux-label ${light ? "text-stone" : "text-brick-dark"}`}>{children}</p>
      <div className="mt-3">
        <Ruler light={light} />
      </div>
    </div>
  );
}

function Stars() {
  return (
    <span className="flex gap-0.5 text-[#f4b400]" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
        </svg>
      ))}
    </span>
  );
}

export function TemplateHero() {
  return (
    <section className="tpl-hero mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 lg:min-h-[calc(100svh-5.25rem)] lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:py-8">
      <div className="tpl-enter">
        <Label>Family-owned · Atlanta &amp; all of Georgia</Label>
        <h2 className="mt-6 font-display text-5xl leading-[1.02] [text-wrap:balance] sm:text-6xl xl:text-[4.6rem]">
          Kitchen, bath and basement remodeling <span className="text-brick">in Atlanta.</span>
        </h2>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-bark [text-wrap:pretty]">
          One family crew from the first visit to the final walkthrough. Some of our clients have called us back for 15 years.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link href="/contact/" className="tpl-btn rounded-full bg-brick px-7 py-4 text-sm font-semibold text-white hover:bg-brick-dark">
            Get a free estimate
          </Link>
          <a href={SITE.phones[0].href} className="tpl-btn rounded-full border border-ink/20 px-7 py-4 text-sm font-semibold hover:border-ink">
            Call {SITE.phones[0].label}
          </a>
        </div>
        <p className="mt-6 flex items-center gap-3 text-sm text-muted">
          <Stars />
          <span>
            <strong className="font-semibold text-ink">{REVIEWS.length} Google reviews,</strong> all five stars
          </span>
        </p>
      </div>
      <div className="tpl-enter tpl-enter-2 relative">
        <div className="tpl-photo relative aspect-[4/5] overflow-hidden rounded-2xl lg:aspect-auto lg:h-[min(76svh,44rem)]">
          <Image src="/images/kitchens/walnut-waterfall-island.jpg" alt="Walnut kitchen with a marble waterfall island" fill priority sizes="(min-width:1024px) 46vw, 100vw" className="object-cover object-[35%_50%]" />
        </div>
        {/* A second real photo overlapping the corner: depth from photographs, not decoration */}
        <div className="tpl-photo absolute -bottom-6 -left-6 hidden aspect-square w-40 overflow-hidden rounded-2xl ring-8 ring-cream sm:block lg:w-48">
          <Image src="/images/bathrooms/gold-fixture-shower.jpg" alt="Marble walk-in shower with brushed gold fixtures" fill sizes="12rem" className="object-cover" />
        </div>
      </div>
    </section>
  );
}

export function TemplateServices() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Label>What we build</Label>
          <h2 className="mt-7 font-display text-5xl leading-[1.05] [text-wrap:balance]">Seven trades, one crew you already know.</h2>
          <p className="mt-5 max-w-sm leading-relaxed text-muted">Pick a room to see our real projects, what&apos;s included and the questions people ask us.</p>
        </div>
        <ul className="divide-y divide-line border-y border-line">
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <Link href={serviceUrl(s)} className="tpl-row group grid grid-cols-[4.5rem_1fr_auto] items-center gap-5 py-4 sm:grid-cols-[6rem_1fr_auto] sm:gap-7">
                <span className="tpl-photo relative aspect-square overflow-hidden rounded-xl">
                  <Image src={s.image.src} alt="" fill sizes="96px" className="object-cover" />
                </span>
                <span className="min-w-0">
                  <span className="block text-lg font-semibold transition-colors group-hover:text-brick sm:text-xl">{s.title}</span>
                  <span className="mt-0.5 block truncate text-sm text-muted">{s.short}</span>
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition-[background-color,border-color,color] duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-cream" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function TemplateProof() {
  const r = REVIEWS.find((x) => x.name === "Craig G.") ?? REVIEWS[0];
  return (
    <section className="bg-ink text-cream">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <Label light>Before &amp; after</Label>
          <h2 className="mt-7 font-display text-5xl leading-[1.05] [text-wrap:balance]">Drag the line. Same room, our work.</h2>
          <figure className="mt-10 border-l-2 border-brick-light pl-6">
            <Stars />
            <blockquote className="mt-3 font-display text-2xl leading-snug text-cream/90">&ldquo;{r.quote}&rdquo;</blockquote>
            <figcaption className="mt-4 text-sm text-cream/60">
              {r.name}, Google review
            </figcaption>
          </figure>
        </div>
        <div className="rounded-3xl bg-cream p-3 text-ink">
          <BeforeAfterTabs pairs={PAIRS.slice(0, 3)} />
        </div>
      </div>
    </section>
  );
}

export function TemplateClose() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <Label>Free estimate</Label>
      <h2 className="mt-7 max-w-4xl font-display text-5xl leading-[1.02] [text-wrap:balance] sm:text-7xl">
        Tell us about the room. <span className="text-brick">We&apos;ll come and look.</span>
      </h2>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/contact/" className="tpl-btn rounded-full bg-brick px-7 py-4 text-sm font-semibold text-white hover:bg-brick-dark">
          Request an estimate
        </Link>
        {SITE.phones.map((ph) => (
          <a key={ph.href} href={ph.href} className="tpl-btn rounded-full border border-ink/20 px-7 py-4 text-sm font-semibold hover:border-ink">
            {ph.label}
          </a>
        ))}
      </div>
    </section>
  );
}
