"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import InView from "./motion/InView";
import { photo } from "@/lib/site";

/* The room each card shows, with the line the floating boxes show while that
   card is in the middle. */
const ROOM = {
  kitchens: { plain: "Kitchens", accent: "to gather in.", text: "Islands, stone counters and custom cabinets." },
  bathrooms: { plain: "Bathrooms", accent: "to unwind.", text: "Walk-in showers, freestanding tubs, tile and glass." },
  basements: { plain: "Basements", accent: "to live in.", text: "Bars, media rooms and a home spa with a sauna." },
  outdoor: { plain: "Decks", accent: "to step out on.", text: "Decks, screened porches and railings, built to last." },
  interiors: { plain: "Interiors", accent: "to open up.", text: "Open floor plans, ceilings, floors and stairs." },
} as const;
type Room = keyof typeof ROOM;

const CARDS: { room: Room; file: string }[] = [
  { room: "basements", file: "sauna-red-lighting" },
  { room: "interiors", file: "open-plan-living" },
  { room: "outdoor", file: "composite-deck-steps" },
  { room: "kitchens", file: "black-shaker-kitchen" },
  { room: "kitchens", file: "white-kitchen-navy-island" },
  { room: "bathrooms", file: "freestanding-tub-window" },
  { room: "basements", file: "media-room-green-ceiling" },
  { room: "bathrooms", file: "soaking-tub-black-fixtures" },
  { room: "outdoor", file: "two-story-deck-framing" },
];
const N = CARDS.length;
const START = 4; // the white kitchen starts in the middle

/* Shape of the fan by distance from the middle (after kovsk.com's hero cards):
   each step out tilts 5° more, sits lower and is a little smaller. */
const RING = [
  { y: 0, s: 1 },
  { y: 5, s: 0.9 },
  { y: 13, s: 0.82 },
  { y: 24, s: 0.76 },
  { y: 36, s: 0.7 },
  { y: 50, s: 0.64 },
];
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const wrap = (i: number) => ((Math.round(i) % N) + N) % N;

/** "Every room of your home": the room photos as a fan of tilted cards.
 *  Visitors turn it sideways: swipe or drag (with momentum), scroll sideways
 *  on a trackpad, or use the arrow buttons / arrow keys. It never moves on its
 *  own and page scrolling up and down leaves it alone. The floating boxes
 *  name the room of the card in the middle.
 *
 *  Smoothness: the cards are moved directly with requestAnimationFrame
 *  (GPU transforms only, no React re-render per frame); React only re-renders
 *  when the middle card changes, to update the boxes. */
export default function RoomsCollage() {
  const fan = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(START);

  // Motion state, kept outside React so moving never re-renders.
  const m = useRef({
    pos: START, // fractional index of the card in the middle
    target: START,
    vel: 0, // cards per ms, while dragging
    dragging: false,
    startX: 0,
    startPos: 0,
    lastX: 0,
    lastT: 0,
    step: 200, // px of drag per card
    maxD: 4,
    frame: 0,
    active: START,
    reduce: false,
  });

  const paint = useCallback(() => {
    const s = m.current;
    for (let i = 0; i < N; i++) {
      const el = cards.current[i];
      if (!el) continue;
      let off = (((i - s.pos) % N) + N) % N;
      if (off > N / 2) off -= N;
      const d = Math.abs(off);
      const k = Math.min(Math.floor(d), RING.length - 2);
      const t = Math.min(d - k, 1);
      const y = lerp(RING[k].y, RING[k + 1].y, t);
      const sc = lerp(RING[k].s, RING[k + 1].s, t);
      const op = Math.max(0, Math.min(1, (s.maxD + 0.5 - d) / 0.5));
      el.style.transform = `translate3d(calc(-50% + ${(off * 100 * 0.62).toFixed(3)}%), ${y.toFixed(3)}%, 0) rotate(${(off * 5).toFixed(3)}deg) scale(${sc.toFixed(4)})`;
      el.style.opacity = op.toFixed(3);
      el.style.visibility = op === 0 ? "hidden" : "visible";
      const z = String(20 - Math.round(d * 2));
      if (el.style.zIndex !== z) el.style.zIndex = z;
    }
    const a = wrap(s.pos);
    if (a !== s.active) {
      s.active = a;
      setActive(a);
    }
  }, []);

  // Eases pos toward target each frame until it settles.
  const run = useCallback(() => {
    const s = m.current;
    if (s.frame) return;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;
      if (!s.dragging) {
        const diff = s.target - s.pos;
        // Critically damped-feeling ease, frame-rate independent.
        s.pos += diff * (1 - Math.exp(-dt / (s.reduce ? 1 : 110)));
        if (Math.abs(diff) < 0.0008) {
          s.pos = s.target;
          paint();
          s.frame = 0;
          return;
        }
      }
      paint();
      s.frame = requestAnimationFrame(tick);
    };
    s.frame = requestAnimationFrame(tick);
  }, [paint]);

  const go = useCallback(
    (by: number) => {
      const s = m.current;
      s.target = Math.round(s.target) + by;
      run();
    },
    [run],
  );

  useEffect(() => {
    const s = m.current;
    const el = fan.current;
    if (!el) return;
    s.reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const measure = () => {
      s.step = (cards.current[0]?.offsetWidth || 260) * 0.62;
      s.maxD = window.matchMedia("(max-width: 639px)").matches ? 2 : 4;
      paint();
    };
    measure();
    window.addEventListener("resize", measure);

    // Sideways trackpad / mouse-wheel scrolling turns the fan; up-and-down
    // scrolling passes through to the page. Settles on a card after a pause.
    let settle = 0;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      s.target += e.deltaX / s.step;
      run();
      window.clearTimeout(settle);
      settle = window.setTimeout(() => {
        s.target = Math.round(s.target);
        run();
      }, 120);
    };
    el.addEventListener("wheel", onWheel, { passive: false });

    // Drag with a mouse or swipe with a finger; flings carry on and snap.
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      s.dragging = false;
      s.startX = s.lastX = e.clientX;
      s.startPos = s.pos;
      s.lastT = e.timeStamp;
      s.vel = 0;
      el.setPointerCapture(e.pointerId);
      el.dataset.down = "1";
    };
    const onMove = (e: PointerEvent) => {
      if (!el.dataset.down) return;
      const dx = e.clientX - s.startX;
      if (!s.dragging) {
        if (Math.abs(dx) < 4) return;
        s.dragging = true;
        el.classList.add("is-dragging");
        run();
      }
      const dt = Math.max(1, e.timeStamp - s.lastT);
      const v = -(e.clientX - s.lastX) / s.step / dt;
      s.vel = s.vel * 0.6 + v * 0.4; // smoothed velocity
      s.lastX = e.clientX;
      s.lastT = e.timeStamp;
      s.pos = s.startPos - dx / s.step;
      s.target = s.pos;
    };
    const onUp = () => {
      if (!el.dataset.down) return;
      delete el.dataset.down;
      if (s.dragging) {
        s.dragging = false;
        el.classList.remove("is-dragging");
        // Momentum: a quick flick travels further, then lands on a card.
        const fling = Math.max(-3, Math.min(3, s.vel * 220));
        s.target = Math.round(s.pos + fling);
        run();
      }
    };
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);

    return () => {
      window.removeEventListener("resize", measure);
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      window.clearTimeout(settle);
      cancelAnimationFrame(s.frame);
      s.frame = 0;
    };
  }, [paint, run]);

  const room = ROOM[CARDS[active].room];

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

      <div
        ref={fan}
        className="fan relative mx-auto mt-12 max-w-7xl sm:mt-16"
        role="region"
        aria-roledescription="carousel"
        aria-label="Room photos: swipe, drag or use the arrow keys to turn"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(-1);
          if (e.key === "ArrowRight") go(1);
        }}
      >
        {CARDS.map((c, i) => {
          const ph = photo(c.room, c.file);
          return (
            <div
              key={c.file}
              ref={(el) => {
                cards.current[i] = el;
              }}
              className="fan-card"
            >
              <div className="fan-face relative h-full w-full overflow-hidden rounded-2xl bg-sand">
                <Image
                  src={ph.src}
                  alt={ph.alt}
                  fill
                  draggable={false}
                  priority={Math.abs(i - START) <= 2}
                  sizes="(min-width:640px) 18vw, 40vw"
                  className="pointer-events-none object-cover"
                />
              </div>
            </div>
          );
        })}

        {/* Floating boxes: the room in the middle card and what we build there. */}
        <div className="fan-chip left-[6%] top-[10%] hidden sm:flex" aria-live="polite">
          <span key={active} className="chip-swap block">
            <span className="block text-xs text-cream/65">Room by room</span>
            <span className="block font-display text-2xl leading-tight">
              {room.plain} <em>{room.accent}</em>
            </span>
          </span>
        </div>
        <div className="fan-chip right-[6%] top-[48%] hidden max-w-[17rem] sm:flex">
          <span key={active} className="chip-swap block">
            <span className="block text-xs text-cream/65">What we build</span>
            <span className="block text-sm leading-snug">{room.text}</span>
          </span>
        </div>
      </div>

      {/* Phones: one box under the fan. */}
      <div className="mx-5 mt-4 rounded-2xl bg-ink px-5 py-4 text-center text-cream sm:hidden" aria-live="polite">
        <span key={active} className="chip-swap block">
          <span className="block font-display text-2xl leading-tight">
            {room.plain} <em>{room.accent}</em>
          </span>
          <span className="mt-1 block text-sm text-cream/70">{room.text}</span>
        </span>
      </div>

      {/* Arrow buttons: turn the fan one card at a time. */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button type="button" onClick={() => go(-1)} aria-label="Previous room" className="fan-arrow">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <p className="lux-label text-muted">Swipe to explore</p>
        <button type="button" onClick={() => go(1)} aria-label="Next room" className="fan-arrow">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}
