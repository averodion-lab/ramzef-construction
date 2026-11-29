import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import InView from "./motion/InView";
import TwoTone from "./motion/TwoTone";
import { SERVICES } from "@/lib/site";

const ICONS: Record<string, ReactNode> = {
  kitchens: <path d="M4 10h16v10H4zM4 14h16M9 10v10M12 3v4M8 5h8l1 5H7z" />,
  bathrooms: <path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-2ZM6 12V6a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2" />,
  basements: <path d="M3 10 12 4l9 6M5 10v10h14V10M9 20v-5h6v5M3 14h2M19 14h2" />,
  decks: <path d="M3 14h18M4 14V9M8 14V9M12 14V9M16 14V9M20 14V9M3 9h18M5 14l-2 6M19 14l2 6M9 18h6" />,
  interiors: <path d="M4 20V8l8-5 8 5v12M4 20h16M9 20v-6h6v6M8 10h8" />,
  exteriors: <path d="M3 11 12 4l9 7M5 10v10h14V10M8 20v-4h3v4M14 13h3v3h-3z" />,
};

/** "Six ways to transform your home" (after kovsk.com's dark service cards):
 *  icon tile, "01 / Kitchens", short text, chips, and an arrow. The project
 *  photo fades in behind the card on hover. */
export default function ServiceCards() {
  return (
    <section className="dot-grid relative overflow-hidden bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <InView className="lux-rise mx-auto max-w-3xl text-center">
          <p className="lux-label text-stone">What we do</p>
          <TwoTone first="One crew." second="Every room." dark className="mt-5 text-5xl sm:text-7xl" />
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-cream/65">
            Start with the room you need most, or let us take on the whole house as one project.
          </p>
        </InView>

        <div className="mt-14 grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <InView key={s.slug} delay={(i % 3) * 120} className="lux-rise">
              <Link
                href={`/services/#${s.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition-colors duration-500 hover:border-brick/60 sm:p-8"
              >
                {/* Project photo, revealed on hover */}
                <Image
                  src={s.image.src}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                  className="scale-110 object-cover opacity-0 transition-[opacity,transform] duration-700 group-hover:scale-100 group-hover:opacity-25"
                />
                <span className="relative flex items-start justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-brick/40 bg-brick/15 text-brick-light">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {ICONS[s.slug]}
                    </svg>
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition-[background-color,transform] duration-500 group-hover:-rotate-45 group-hover:bg-brick">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </span>
                <span className="relative mt-8 text-sm text-brick-light">
                  0{i + 1} / {s.slug.charAt(0).toUpperCase() + s.slug.slice(1)}
                </span>
                <span className="relative mt-2 text-2xl font-semibold">{s.title}</span>
                <span className="relative mt-3 flex-1 leading-relaxed text-cream/65">{s.short}</span>
                <span className="relative mt-6 flex flex-wrap gap-2">
                  {s.points.map((pt) => (
                    <span key={pt} className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-cream/80">
                      {pt}
                    </span>
                  ))}
                </span>
              </Link>
            </InView>
          ))}
        </div>
      </div>
    </section>
  );
}
