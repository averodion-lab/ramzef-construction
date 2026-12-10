import InView from "./motion/InView";
import ReviewRail from "./ReviewRail";
import TwoTone from "./motion/TwoTone";
import { REVIEWS, SITE, type Review } from "@/lib/site";

const GOOGLE = SITE.social.find((s) => s.name === "Google");

function Stars({ className = "" }: { className?: string }) {
  return (
    <span className={`flex gap-0.5 text-[#f4b400] ${className}`} aria-label="5 out of 5 stars" role="img">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
        </svg>
      ))}
    </span>
  );
}

function GoogleG() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.6 13.2l7.8 6.1C12.3 13.6 17.6 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.5 5.8c4.4-4 6.8-10 6.8-17.2z" />
      <path fill="#FBBC05" d="M10.4 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6.1C1 16.5 0 20.1 0 24s1 7.5 2.6 10.8l7.8-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.4 0-11.7-4.1-13.6-9.8l-7.8 6.1C6.6 42.6 14.6 48 24 48z" />
    </svg>
  );
}

function Card({ r }: { r: Review }) {
  return (
    <figure className="flex w-[19rem] shrink-0 snap-start flex-col rounded-2xl border-t-2 border-line bg-cream p-7 sm:w-[24rem]">
      <div className="flex items-center justify-between">
        <Stars />
        <GoogleG />
      </div>
      <blockquote className="mt-5 flex-1 font-display text-lg leading-snug sm:text-xl">&ldquo;{r.quote}&rdquo;</blockquote>
      <figcaption className="mt-6 flex items-baseline justify-between gap-3">
        <span className="text-sm font-semibold">{r.name}</span>
        {r.tag && <span className="lux-label text-right text-[0.58rem] tracking-[0.2em] text-muted">{r.tag}</span>}
      </figcaption>
    </figure>
  );
}

/** Google reviews in one row that stays still until the visitor swipes, drags
 *  or uses the arrows (ReviewRail). */
export default function Testimonials() {
  return (
    <section id="reviews" className="scroll-mt-20 overflow-hidden bg-sand py-20 sm:py-28">
      <InView className="lux-rise mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-5 sm:px-8">
        <div>
          <p className="lux-label flex items-center gap-2 text-muted">
            <GoogleG /> Google reviews
          </p>
          <TwoTone first="Our clients" second="say it best." className="mt-5 text-5xl sm:text-7xl" />
        </div>
        <div className="max-w-sm">
          <p className="leading-relaxed text-muted">
            Many of our clients have trusted us for over a decade, with project after project. In their own words:
          </p>
          {GOOGLE && (
            <a
              href={GOOGLE.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 border-b border-current pb-1 text-sm font-semibold transition-colors hover:text-brick"
            >
              <GoogleG /> See all our reviews on Google
            </a>
          )}
          <a
            href={SITE.reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block w-fit text-sm text-muted underline underline-offset-4 transition-colors hover:text-ink"
          >
            Worked with us? Leave a review
          </a>
        </div>
      </InView>

      <div className="mt-12">
        <ReviewRail label="Google reviews">
          {REVIEWS.map((r) => (
            <Card key={r.name} r={r} />
          ))}
        </ReviewRail>
      </div>

      {/* Facts from the reviews, in laurel badges */}
      <div className="mx-auto mt-14 grid max-w-7xl grid-cols-2 gap-4 px-5 sm:px-8 lg:grid-cols-4">
        {BADGES.map((b, i) => (
          <InView key={b.label} delay={i * 120} className="lux-rise flex flex-col items-center rounded-3xl bg-cream px-4 py-8 text-center">
            <span className="relative flex h-20 w-28 items-center justify-center">
              <Laurel className="absolute inset-0 h-full w-full text-muted" />
              <span className="relative font-sans text-2xl font-bold">{b.value}</span>
            </span>
            {b.stars && <Stars className="mt-3" />}
            <span className="mt-3 text-sm font-semibold">{b.label}</span>
            <span className="mt-1 text-xs text-muted">{b.note}</span>
          </InView>
        ))}
      </div>
    </section>
  );
}

const BADGES: { value: string; label: string; note: string; stars?: boolean }[] = [
  { value: String(SITE.googleReviewCount), label: "Google reviews", note: "5 stars from real clients", stars: true },
  { value: "15", label: "Years with one client", note: "Our longest relationship" },
  { value: "7", label: "Homes for one client", note: "And counting" },
  { value: "GA", label: "Family-owned", note: "Local to Georgia" },
];

/** Two olive branches around a value. */
function Laurel({ className = "" }: { className?: string }) {
  const leaves = Array.from({ length: 6 }, (_, i) => i);
  const side = (flip: boolean) => (
    <g transform={flip ? "translate(112 0) scale(-1 1)" : undefined}>
      <path d="M30 74 C14 62 10 40 18 14" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {leaves.map((i) => {
        const t = i / 5;
        const y = 70 - t * 54;
        const x = 28 - Math.sin(t * Math.PI * 0.9) * 13 - t * 4;
        return <ellipse key={i} cx={x - 5} cy={y} rx="6.5" ry="2.6" transform={`rotate(${-35 - t * 30} ${x - 5} ${y})`} fill="currentColor" />;
      })}
    </g>
  );
  return (
    <svg viewBox="0 0 112 80" className={className} aria-hidden="true">
      {side(false)}
      {side(true)}
    </svg>
  );
}
