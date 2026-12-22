"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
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
function ring(d: number) {
  const i = Math.min(Math.floor(d), RING.length - 2);
  const t = Math.min(d - i, 1);
  return { y: lerp(RING[i].y, RING[i + 1].y, t), s: lerp(RING[i].s, RING[i + 1].s, t) };
}

/** "Every room of your home": the room photos as a fan of tilted cards.
 *  Visitors turn it sideways: swipe or drag, scroll sideways on a trackpad,
 *  use the arrow buttons or the arrow keys. It never moves on its own and
 *  page scrolling up and down leaves it alone. The floating boxes name the
 *  room of the card in the middle. */
export default function RoomsCollage() {
  const fan = useRef<HTMLDivElement>(null);
  const [turn, setTurn] = useState(4); // index of the card in the middle (fractional while dragging)
  const [dragging, setDragging] = useState(false);
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const set = () => setPhone(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  // Sideways trackpad / mouse-wheel scrolling turns the fan; up-and-down
  // scrolling passes through to the page. It settles on a card after a pause.
  useEffect(() => {
    const el = fan.current;
    if (!el) return;
    let settle = 0;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      const step = el.querySelector<HTMLElement>(".fan-card")?.offsetWidth || 200;
      setTurn((t) => t + e.deltaX / (step * 0.7));
      window.clearTimeout(settle);
      settle = window.setTimeout(() => setTurn((t) => Math.round(t)), 140);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      window.clearTimeout(settle);
    };
  }, []);

  // Drag with a mouse or swipe with a finger.
  const drag = useRef<{ x: number; start: number; step: number; moved: boolean } | null>(null);
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const step = (fan.current?.querySelector<HTMLElement>(".fan-card")?.offsetWidth || 200) * 0.7;
    drag.current = { x: e.clientX, start: turn, step, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) < 6) return;
    if (!d.moved) setDragging(true);
    d.moved = true;
    setTurn(d.start - dx / d.step);
  };
  const onPointerUp = () => {
    if (!drag.current) return;
    drag.current = null;
    setDragging(false);
    setTurn((t) => Math.round(t));
  };
  const go = (by: number) => setTurn((t) => Math.round(t) + by);

  const active = ((Math.round(turn) % N) + N) % N;
  const room = ROOM[CARDS[active].room];
  const maxD = phone ? 2 : 4;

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
        className={`fan relative mx-auto mt-12 max-w-7xl sm:mt-16 ${dragging ? "is-dragging" : ""}`}
        role="region"
        aria-roledescription="carousel"
        aria-label="Room photos: swipe, drag or use the arrow keys to turn"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(-1);
          if (e.key === "ArrowRight") go(1);
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {CARDS.map((c, i) => {
          // Signed distance from the middle, wrapped so the fan loops.
          let off = (((i - turn) % N) + N) % N;
          if (off > N / 2) off -= N;
          const d = Math.abs(off);
          const { y, s } = ring(d);
          const opacity = Math.max(0, Math.min(1, (maxD + 0.5 - d) / 0.5));
          const ph = photo(c.room, c.file);
          return (
            <div
              key={c.file}
              className="fan-card"
              aria-hidden={opacity === 0}
              style={{
                transform: `translateX(calc(-50% + ${off} * var(--step) * 100%)) translateY(${y}%) rotate(${off * 5}deg) scale(${s})`,
                opacity,
                zIndex: Math.round(20 - d * 2),
              }}
            >
              <div className="fan-face relative h-full w-full overflow-hidden rounded-2xl bg-sand">
                <Image src={ph.src} alt={ph.alt} fill draggable={false} sizes="(min-width:640px) 18vw, 40vw" className="pointer-events-none object-cover" />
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
