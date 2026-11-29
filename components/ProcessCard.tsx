"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/* "How it works" as a project timeline card (after kovsk.com's growth-plan
   dashboard): a checklist that ticks itself off when it scrolls into view,
   next to a dark card with the project photo and a rolling "% complete".
   The tabs switch the example project. */

const STEPS = [
  ["Free estimate", "We visit, measure and listen"],
  ["Design & materials", "Layout, finishes and timeline agreed"],
  ["Build", "Our crew on site, cleaning up as we go"],
  ["Final walkthrough", "Every detail checked with you"],
];

const PROJECTS = [
  { tab: "Kitchen", title: "Kitchen remodel", src: "/images/kitchens/walnut-waterfall-island.jpg" },
  { tab: "Bath", title: "Bathroom renovation", src: "/images/bathrooms/gold-fixture-shower.jpg" },
  { tab: "Deck", title: "Deck & screened porch", src: "/images/outdoor/screened-porch-deck.jpg" },
];

const TILES = [
  ["Estimate", "Free"],
  ["Clean-up", "Always"],
  ["Contact", "One crew"],
];

const STEP_MS = 900;

export default function ProcessCard() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(0); // how many steps are ticked
  const [project, setProject] = useState(0);
  const [started, setStarted] = useState(false);

  // Start ticking the first time the card is on screen (all at once with reduced motion).
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setDone(STEPS.length));
      return () => cancelAnimationFrame(id);
    }
    if (done >= STEPS.length) return;
    const t = setTimeout(() => setDone((d) => d + 1), done === 0 ? 300 : STEP_MS);
    return () => clearTimeout(t);
  }, [started, done]);

  // Switching project replays the checklist.
  const pick = (i: number) => {
    if (i === project) return;
    setProject(i);
    setDone(0);
  };

  const pct = Math.round((done / STEPS.length) * 100);
  const p = PROJECTS[project];

  return (
    <div
      ref={root}
      className="grid gap-3 rounded-[2rem] bg-white p-3 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.35)] lg:grid-cols-[0.9fr_1.4fr]"
    >
      {/* Checklist */}
      <div className="rounded-3xl bg-cream p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xl font-semibold">Your remodel</p>
            <p className="text-sm text-muted">One crew handles every step</p>
          </div>
          <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#e3f4e8] px-3 py-1 text-xs font-semibold text-[#2e7d4a]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2e9d55]" /> {done >= STEPS.length ? "Finished" : "On track"}
          </span>
        </div>
        <ol className="relative mt-8 space-y-7">
          <span className="absolute bottom-4 left-[17px] top-4 w-0.5 bg-line" aria-hidden="true" />
          <span
            className="absolute left-[17px] top-4 w-0.5 bg-[#2e9d55] transition-[height] duration-700 ease-out"
            style={{ height: `calc(${Math.max(0, done - 1) / (STEPS.length - 1)} * (100% - 2rem))` }}
            aria-hidden="true"
          />
          {STEPS.map(([t, d], i) => {
            const on = i < done;
            return (
              <li key={t} className="relative flex items-center gap-4">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-[background-color,border-color,transform] duration-500 ${
                    on ? "scale-100 bg-[#2e9d55] text-white" : "scale-90 border border-line bg-white text-transparent"
                  }`}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="m2.5 7.5 3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div className="flex-1">
                  <p className="font-semibold">
                    <span className="mr-2 text-sm text-brick">0{i + 1}</span>
                    {t}
                  </p>
                  <p className="text-sm text-muted">{d}</p>
                </div>
                <span className={`text-sm font-semibold transition-colors duration-500 ${on ? "text-[#2e7d4a]" : "text-muted/60"}`}>
                  {on ? "Done" : "Next"}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Project card */}
      <div className="relative min-h-[22rem] overflow-hidden rounded-3xl bg-ink p-6 text-cream sm:p-8">
        {PROJECTS.map((x, i) => (
          <Image
            key={x.src}
            src={x.src}
            alt=""
            fill
            sizes="(min-width:1024px) 55vw, 100vw"
            className={`object-cover transition-opacity duration-700 ${i === project ? "opacity-60" : "opacity-0"}`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />
        <div className="relative flex h-full flex-col">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm text-cream/70">{p.title}</p>
              <p className="mt-1 font-sans text-5xl font-bold tabular-nums" aria-live="polite">
                {pct}
                <span className="ml-1 text-xl font-normal text-cream/70">% complete</span>
              </p>
            </div>
            <div className="flex gap-2" role="group" aria-label="Example project">
              {PROJECTS.map((x, i) => (
                <button
                  key={x.tab}
                  type="button"
                  aria-pressed={i === project}
                  onClick={() => pick(i)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs backdrop-blur transition-colors ${
                    i === project ? "border-brick bg-brick/25 text-white" : "border-white/20 bg-black/20 text-cream/75 hover:border-white/50"
                  }`}
                >
                  {x.tab}
                </button>
              ))}
            </div>
          </div>
          {/* Progress bar */}
          <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/15">
            <div className="h-full rounded-full bg-brick-light transition-[width] duration-700 ease-out" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-auto grid grid-cols-3 gap-2 pt-10 sm:gap-3">
            {TILES.map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-white/10 bg-black/30 p-3 backdrop-blur sm:p-4">
                <p className="text-xs text-cream/60">{k}</p>
                <p className="mt-1 text-base font-semibold sm:text-lg">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
