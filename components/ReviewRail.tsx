"use client";

import { useRef, useState, type ReactNode } from "react";

/** A row of review cards that stays still until the visitor moves it: swipe
 *  on a phone, scroll or drag with a mouse, or use the arrow buttons (which
 *  also work from the keyboard). Cards snap into place. */
export default function ReviewRail({ children, label }: { children: ReactNode; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = () => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  const go = (dir: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(300, el.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <div>
      <div
        ref={track}
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={update}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse" || !track.current) return;
          drag.current = { x: e.clientX, left: track.current.scrollLeft };
          track.current.classList.add("is-dragging");
        }}
        onPointerMove={(e) => {
          if (!drag.current || !track.current) return;
          track.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
        }}
        onPointerUp={() => {
          drag.current = null;
          track.current?.classList.remove("is-dragging");
        }}
        onPointerLeave={() => {
          drag.current = null;
          track.current?.classList.remove("is-dragging");
        }}
        className="review-rail flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-4 sm:scroll-px-8 sm:px-8 lg:scroll-px-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
      >
        {children}
      </div>
      <div className="mx-auto mt-6 flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <p className="text-sm text-muted">Swipe or use the arrows to read more</p>
        <div className="flex gap-2">
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => go(d)}
              disabled={d < 0 ? edge.start : edge.end}
              aria-label={d < 0 ? "Previous reviews" : "Next reviews"}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/20 bg-cream transition-[background-color,border-color,color,opacity] hover:border-ink hover:bg-ink hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-35 disabled:hover:bg-cream disabled:hover:text-ink"
            >
              <svg width="8" height="14" viewBox="0 0 8 14" fill="none" aria-hidden="true" className={d < 0 ? "" : "rotate-180"}>
                <path d="M7 1 1 7l6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
