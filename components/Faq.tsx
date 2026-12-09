import InView from "./motion/InView";
import TwoTone from "./motion/TwoTone";
import { FAQ } from "@/lib/site";

type Item = { q: string; a: string };

/** "Good questions, straight answers": an accordion that opens smoothly
 *  (native <details>, so it works without JavaScript). */
export default function Faq({
  items = FAQ,
  first = "Good questions.",
  second = "Straight answers.",
}: {
  items?: Item[];
  first?: string;
  second?: string;
}) {
  return (
    <section id="faq" className="scroll-mt-20 mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
      <InView className="lux-rise">
        <p className="lux-label text-muted">FAQ</p>
        <TwoTone first={first} second={second} className="mt-5 text-5xl sm:text-6xl" />
        <p className="mt-6 max-w-sm leading-relaxed text-muted">Anything else on your mind? Call us, we&apos;re happy to talk it through.</p>
      </InView>
      <div className="divide-y divide-line border-y border-line">
        {items.map((f, i) => (
          <InView key={f.q} delay={i * 80} className="lux-rise">
            <details className="faq group" name="faq">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold sm:text-xl">
                {f.q}
                <span className="faq-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line transition-[transform,background-color,border-color,color] duration-500 group-open:rotate-45 group-open:border-ink group-open:bg-ink group-open:text-white">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <div className="faq-body">
                <p className="max-w-2xl pb-6 leading-relaxed text-muted">{f.a}</p>
              </div>
            </details>
          </InView>
        ))}
      </div>
    </section>
  );
}
