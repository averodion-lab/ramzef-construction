"use client";

import { useState } from "react";
import BeforeAfter from "./BeforeAfter";

export type Pair = { tab: string; before: string; after: string; alt: string; text: string };

/** Real before/after pairs. TODO: add a pair here whenever the owner sends
 *  matching before and after photos (same spot, similar angle). */
export const PAIRS: Pair[] = [
  {
    tab: "Marble & gold bath",
    before: "/images/before-after/bath-marble-before.jpg",
    after: "/images/before-after/bath-marble-after.jpg",
    alt: "a bathroom with a glass-block window",
    text: "An oak vanity and corner tub replaced with a black-and-marble walk-in shower, brushed gold fixtures and a new vanity.",
  },
  {
    tab: "Bathroom vanity",
    before: "/images/before-after/bath-vanity-before.jpg",
    after: "/images/before-after/bath-vanity-after.jpg",
    alt: "a primary bathroom vanity",
    text: "An old vanity and tile floor replaced with a new double vanity, stone counters, modern mirrors and plank flooring.",
  },
  {
    tab: "Shower & tub",
    before: "/images/before-after/bath-shower-before.jpg",
    after: "/images/before-after/bath-shower-after.jpg",
    alt: "a primary bathroom shower and tub",
    text: "A framed glass shower and built-in tub turned into a tiled walk-in shower and a freestanding soaking tub.",
  },
  {
    tab: "Exterior",
    before: "/images/exterior/before-house.jpg",
    after: "/images/exterior/after-house.jpg",
    alt: "a two-story home with a garage",
    text: "A full exterior repaint, new garage doors and fresh trim.",
  },
];

/** Tabs to pick a before/after pair, and the drag-to-compare slider. */
export default function BeforeAfterTabs({ className = "" }: { className?: string }) {
  const [i, setI] = useState(0);
  const p = PAIRS[i];
  return (
    <div className={className}>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Choose a project">
        {PAIRS.map((x, j) => (
          <button
            key={x.tab}
            type="button"
            aria-pressed={i === j}
            onClick={() => setI(j)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${i === j ? "bg-ink text-cream" : "bg-sand hover:bg-line"}`}
          >
            {x.tab}
          </button>
        ))}
      </div>
      <BeforeAfter key={p.tab} before={p.before} after={p.after} alt={p.alt} className="aspect-[4/5] overflow-hidden rounded-3xl lg:aspect-square" />
      <p key={`t-${p.tab}`} className="values-text mt-4 text-sm leading-relaxed text-muted">
        {p.text}
      </p>
    </div>
  );
}
