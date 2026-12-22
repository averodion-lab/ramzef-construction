import Link from "next/link";
import InView from "./motion/InView";
import TwoTone from "./motion/TwoTone";
import GeorgiaMap from "./GeorgiaMap";
import { SITE } from "@/lib/site";

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-stone" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/** "Based in Georgia" (after kovsk.com's Nashville map): contact details on
 *  the left, a real map of the service area on the right. */
export default function ServiceArea() {
  return (
    <section className="overflow-hidden bg-[#0f0e0d] text-cream">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <InView className="lux-rise">
          <p className="lux-label text-stone">Where we work</p>
          <TwoTone first="Serving all" second="of Georgia." dark className="mt-5 text-5xl sm:text-7xl" />
          <p className="mt-6 max-w-md leading-relaxed text-cream/65">
            From the Atlanta metro up into North Georgia, down through South Georgia and over to the Alabama lakes, our crew comes to you.
          </p>
          <ul className="mt-9 space-y-4">
            {SITE.phones.map((ph) => (
              <li key={ph.href} className="flex items-center gap-4">
                <Icon d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                <a href={ph.href} className="text-lg transition-colors hover:text-brick-light">
                  {ph.label}
                </a>
              </li>
            ))}
            <li className="flex items-center gap-4">
              <Icon d="M3 6h18v12H3zM3 7l9 6 9-6" />
              <a href={`mailto:${SITE.email}`} className="break-all text-lg transition-colors hover:text-brick-light">
                {SITE.email}
              </a>
            </li>
            <li className="flex items-center gap-4">
              <Icon d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12ZM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
              <Link href="/service-areas/" className="text-lg text-cream/85 underline decoration-white/25 underline-offset-4 transition-colors hover:text-brick-light">
                Based in Canton · {SITE.area}
              </Link>
            </li>
          </ul>
          <Link href="/contact/" className="btn btn-red lux-shine mt-10">
            Get a free estimate
          </Link>
        </InView>

        <InView className="lux-rise relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-[#141211] sm:aspect-[600/480]" delay={150}>
          <GeorgiaMap className="absolute inset-0" />
        </InView>
      </div>
    </section>
  );
}
