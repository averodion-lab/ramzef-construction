import Link from "next/link";
import type { ReactNode } from "react";
import InView from "./motion/InView";

/* "What we do": icons with one-line descriptions. Phones: icon beside the
   text in a tight list. Larger screens: a 4 × 2 grid. */

const ITEMS: { title: string; text: string; href: string; icon: ReactNode }[] = [
  {
    title: "Kitchens",
    text: "Cabinets, stone counters, islands and lighting.",
    href: "/services/kitchen-remodeling/",
    icon: <path d="M4 10h16v10H4zM4 14h16M9 10v10M12 3v4M8 5h8l1 5H7z" />,
  },
  {
    title: "Bathrooms",
    text: "Walk-in showers, tubs, vanities and tile.",
    href: "/services/bathroom-remodeling/",
    icon: <path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-2ZM6 12V6a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2" />,
  },
  {
    title: "Basements",
    text: "Bars, media rooms, saunas and gyms.",
    href: "/services/basement-finishing/",
    icon: <path d="M3 10 12 4l9 7M5 10v10h14V10M9 20v-5h6v5M3 14h2M19 14h2" />,
  },
  {
    title: "Decks & porches",
    text: "Composite decks, stairs and screened porches.",
    href: "/services/deck-building/",
    icon: <path d="M3 14h18M4 14V9M8 14V9M12 14V9M16 14V9M20 14V9M3 9h18M5 14l-2 6M19 14l2 6M9 18h6" />,
  },
  {
    title: "Historic restoration",
    text: "Older homes brought back with care.",
    href: "/services/historic-restoration/",
    icon: <path d="M4 21V9l8-6 8 6v12M4 21h16M8 21v-7h8v7M8 11h1M15 11h1M12 7v.5" />,
  },
  {
    title: "Flooring & tile",
    text: "Hardwood, plank and tile, laid right.",
    href: "/services/interior-remodeling/",
    icon: <path d="M3 3h18v18H3zM3 9h18M3 15h18M9 3v6M15 9v6M9 15v6" />,
  },
  {
    title: "Painting & drywall",
    text: "Inside and out, framing to finish.",
    href: "/services/interior-remodeling/",
    icon: <path d="M4 4h13v5H4zM17 6.5h3V12h-8v3M11 15h2v6h-2z" />,
  },
  {
    title: "Built-ins & closets",
    text: "Shelves, cabinets and custom storage.",
    href: "/services/interior-remodeling/",
    icon: <path d="M4 3h16v18H4zM12 3v18M4 12h16M9.5 7.5v1M14.5 7.5v1M9.5 15.5v1M14.5 15.5v1" />,
  },
];

export default function WhatWeDo() {
  return (
    <section className="bg-sand">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-20">
        <InView className="lux-rise flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="lux-label text-brick">What we do</p>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:mt-5 sm:text-6xl">
              One crew, <em>every room.</em>
            </h2>
          </div>
          <Link href="/services/" className="tap lux-label border-b border-ink pb-1">
            All services
          </Link>
        </InView>

        <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-6 sm:mt-12 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-4">
          {ITEMS.map((it, i) => (
            <InView as="li" key={it.title} delay={(i % 4) * 100} className="lux-rise">
              <Link href={it.href} className="group block border-t border-line pt-4 sm:pt-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brick/10 text-brick transition-colors duration-300 group-hover:bg-brick group-hover:text-white sm:h-14 sm:w-14 sm:rounded-2xl">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 sm:h-6 sm:w-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {it.icon}
                  </svg>
                </span>
                <span className="block">
                  <span className="mt-3 block text-[0.95rem] font-semibold leading-snug transition-colors group-hover:text-brick sm:mt-5 sm:text-lg">{it.title}</span>
                  <span className="mt-1 block text-xs leading-relaxed text-muted sm:mt-1.5 sm:text-sm">{it.text}</span>
                </span>
              </Link>
            </InView>
          ))}
        </ul>
      </div>
    </section>
  );
}
