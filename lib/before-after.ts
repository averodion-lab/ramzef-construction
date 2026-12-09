import type { Category } from "./site";

export type Pair = { tab: string; category: Category; before: string; after: string; alt: string; text: string };

/** Real before/after pairs. TODO: add a pair here whenever the owner sends
 *  matching before and after photos (same spot, similar angle). */
export const PAIRS: Pair[] = [
  {
    tab: "Spa bath: room",
    category: "bathrooms",
    before: "/images/before-after/spa-bath-room-before.jpg",
    after: "/images/before-after/spa-bath-room-after.jpg",
    alt: "a primary bathroom taken down to the studs",
    text: "Taken down to the studs and rebuilt: a walnut double vanity with lit mirrors, and a walk-in glass shower with a freestanding tub inside.",
  },
  {
    tab: "Spa bath: tub",
    category: "bathrooms",
    before: "/images/before-after/spa-bath-tub-before.jpg",
    after: "/images/before-after/spa-bath-tub-after.jpg",
    alt: "the tub corner of a gutted bathroom",
    text: "The old tub and broken floor removed, replaced with a large-format tile wet room: a rain shower and a freestanding tub behind glass.",
  },
  {
    tab: "Marble & gold bath",
    category: "bathrooms",
    before: "/images/before-after/bath-marble-before.jpg",
    after: "/images/before-after/bath-marble-after.jpg",
    alt: "a bathroom with a glass-block window",
    text: "An oak vanity and corner tub replaced with a black-and-marble walk-in shower, brushed gold fixtures and a new vanity.",
  },
  {
    tab: "Bathroom vanity",
    category: "bathrooms",
    before: "/images/before-after/bath-vanity-before.jpg",
    after: "/images/before-after/bath-vanity-after.jpg",
    alt: "a primary bathroom vanity",
    text: "An old vanity and tile floor replaced with a new double vanity, stone counters, modern mirrors and plank flooring.",
  },
  {
    tab: "Shower & tub",
    category: "bathrooms",
    before: "/images/before-after/bath-shower-before.jpg",
    after: "/images/before-after/bath-shower-after.jpg",
    alt: "a primary bathroom shower and tub",
    text: "A framed glass shower and built-in tub turned into a tiled walk-in shower and a freestanding soaking tub.",
  },
  {
    tab: "Exterior",
    category: "exterior",
    before: "/images/exterior/before-house.jpg",
    after: "/images/exterior/after-house.jpg",
    alt: "a two-story home with a garage",
    text: "A full exterior repaint, new garage doors and fresh trim.",
  },
];
