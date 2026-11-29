"use client";

/* Design ideas taken from kovsk.com, shown on Ramzef content so the owner can
   pick which ones go on the real site. Only used by /design-ideas/. */

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import InView from "@/components/motion/InView";
import { SITE } from "@/lib/site";

function Check({ on = true }: { on?: boolean }) {
  return (
    <span
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-700 ${on ? "bg-[#2e9d55] text-white" : "border border-line bg-white text-transparent"}`}
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path d="m2.5 7.5 3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* A. Project timeline card (kovsk hero "growth plan" dashboard)        */
/* ------------------------------------------------------------------ */
const STEPS = [
  ["Free estimate", "We visit, measure and listen"],
  ["Design & materials", "Layout, finishes and timeline agreed"],
  ["Build", "Our crew on site, cleaning up as we go"],
  ["Final walkthrough", "Every detail checked with you"],
];

export function IdeaTimeline() {
  const [step, setStep] = useState(4);
  return (
    <InView className="lux-rise grid gap-3 rounded-[2rem] bg-white p-3 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.35)] lg:grid-cols-[0.9fr_1.4fr]">
      <div className="rounded-3xl bg-cream p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xl font-semibold">Your remodel</p>
            <p className="text-sm text-muted">One crew handles every step</p>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-[#e3f4e8] px-3 py-1 text-xs font-semibold text-[#2e7d4a]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2e9d55]" /> On track
          </span>
        </div>
        <ol className="relative mt-8 space-y-7">
          <span className="absolute bottom-4 left-[17px] top-4 w-0.5 bg-line" aria-hidden="true" />
          <span
            className="absolute left-[17px] top-4 w-0.5 bg-[#2e9d55] transition-[height] duration-700"
            style={{ height: `calc(${(Math.max(1, step) - 1) / (STEPS.length - 1)} * (100% - 2rem))` }}
            aria-hidden="true"
          />
          {STEPS.map(([t, d], i) => (
            <li key={t} className="relative flex items-center gap-4">
              <Check on={i < step} />
              <div className="flex-1">
                <p className="font-semibold">{t}</p>
                <p className="text-sm text-muted">{d}</p>
              </div>
              <span className={`text-sm font-semibold ${i < step ? "text-[#2e7d4a]" : "text-muted"}`}>{i < step ? "Done" : "Next"}</span>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex gap-2">
          {[1, 2, 3, 4].map((n) => (
            <button key={n} type="button" onClick={() => setStep(n)} className={`rounded-full px-3 py-1.5 text-xs ${step === n ? "bg-ink text-cream" : "bg-sand"}`}>
              Step {n}
            </button>
          ))}
        </div>
      </div>
      <div className="relative overflow-hidden rounded-3xl bg-ink p-6 text-cream sm:p-8">
        <Image src="/images/kitchens/walnut-waterfall-island.jpg" alt="" fill sizes="50vw" className="object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />
        <div className="relative flex h-full flex-col">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-cream/60">Kitchen remodel</p>
              <p className="mt-1 font-sans text-5xl font-bold">
                {Math.round((step / STEPS.length) * 100)}
                <span className="ml-1 text-xl font-normal text-cream/60">% complete</span>
              </p>
            </div>
            <div className="flex gap-2">
              {["Kitchen", "Bath", "Deck"].map((x, i) => (
                <span key={x} className={`rounded-full border px-3 py-1 text-xs ${i === 0 ? "border-brick bg-brick/20 text-brick-light" : "border-white/15 text-cream/60"}`}>
                  {x}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-auto grid grid-cols-3 gap-3 pt-10">
            {[
              ["Estimate", "Free"],
              ["Clean-up", "Always"],
              ["Contact", "One crew"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="text-xs text-cream/60">{k}</p>
                <p className="mt-1 text-lg font-semibold">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </InView>
  );
}

/* ------------------------------------------------------------------ */
/* B. Project planner (kovsk "how many people would you hire" slider)   */
/* ------------------------------------------------------------------ */
const ROOMS = ["Kitchen", "Bathroom", "Basement", "Deck / porch", "Flooring", "Painting", "Built-ins", "Exterior"];
const SCOPES = [
  ["Refresh", "Paint, fixtures, hardware, small fixes"],
  ["Remodel", "New cabinets, counters, tile, lighting"],
  ["Full renovation", "Down to the studs, new layout"],
];

export function IdeaPlanner() {
  const [rooms, setRooms] = useState<string[]>(["Kitchen", "Bathroom"]);
  const [scope, setScope] = useState(1);
  const toggle = (r: string) => setRooms((x) => (x.includes(r) ? x.filter((y) => y !== r) : [...x, r]));
  const summary = `${rooms.join(" + ") || "Not sure yet"} · ${SCOPES[scope][0]}`;
  return (
    <InView className="lux-rise grid overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_80px_-40px_rgba(0,0,0,0.35)] lg:grid-cols-2">
      <div className="p-7 sm:p-10">
        <p className="text-2xl font-semibold">What would you like to build?</p>
        <p className="mt-2 text-muted">Pick your rooms and how big the job is. We&apos;ll bring it to your free estimate.</p>
        <div className="mt-7 flex flex-wrap gap-2">
          {ROOMS.map((r) => {
            const on = rooms.includes(r);
            return (
              <button
                key={r}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(r)}
                className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm transition-colors ${on ? "bg-brick/10 text-brick-dark" : "bg-sand text-muted"}`}
              >
                <span aria-hidden="true">{on ? "✓" : "+"}</span> {r}
              </button>
            );
          })}
        </div>
        <p className="mt-9 font-sans text-6xl font-bold leading-none text-brick">
          {scope + 1}
          <span className="ml-3 font-sans text-xl text-ink">{SCOPES[scope][0]}</span>
        </p>
        <input
          type="range"
          min={0}
          max={2}
          value={scope}
          onChange={(e) => setScope(Number(e.target.value))}
          aria-label="Project size"
          className="planner-range mt-6 w-full"
          style={{ background: `linear-gradient(90deg, #c62828 ${scope * 50}%, #eee8e0 ${scope * 50}%)` }}
        />
        <div className="mt-3 flex justify-between text-sm text-muted">
          {SCOPES.map(([s]) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </div>
      <div className="relative bg-ink p-7 text-cream sm:p-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(198,40,40,0.35),transparent_60%)]" />
        <div className="relative">
          <p className="text-cream/60">Your project</p>
          <p key={summary} className="values-text mt-2 font-display text-4xl leading-tight sm:text-5xl">
            {summary}
          </p>
          <p className="mt-3 text-sm text-cream/70">{SCOPES[scope][1]}</p>
          <ul className="mt-8 space-y-3 border-t border-white/10 pt-6">
            {["Free on-site estimate", "Materials and timeline agreed up front", "One crew from start to finish"].map((x) => (
              <li key={x} className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2e9d55]/20 text-[#5fd08a]">✓</span>
                {x}
              </li>
            ))}
          </ul>
          <Link href={`/contact/?project=${encodeURIComponent(summary)}`} className="btn btn-red lux-shine mt-9">
            Send this to us →
          </Link>
        </div>
      </div>
    </InView>
  );
}

/* ------------------------------------------------------------------ */
/* C. Project cards (kovsk Projects page)                               */
/* ------------------------------------------------------------------ */
const CASES = [
  { title: "Cherry & stone kitchen", tag: "Kitchen", img: "/images/kitchens/cherry-kitchen-island.jpg", side: "/images/kitchens/cherry-kitchen-gas-range.jpg" },
  { title: "Marble & gold bath", tag: "Bathroom", img: "/images/bathrooms/gold-fixture-shower.jpg", side: "/images/bathrooms/black-vanity-marble.jpg" },
];

export function IdeaCases() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {CASES.map((c, i) => (
        <InView key={c.title} delay={i * 150} className="lux-rise">
          <Link href="/portfolio/" className="group block overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_80px_-40px_rgba(0,0,0,0.35)]">
            <div className="dot-grid relative aspect-[16/11] overflow-hidden bg-ink">
              <div className="absolute left-[8%] top-[10%] h-[80%] w-[52%] overflow-hidden rounded-2xl shadow-2xl transition-transform duration-700 group-hover:-translate-y-2">
                <Image src={c.img} alt="" fill sizes="30vw" className="object-cover" />
              </div>
              <div className="absolute right-[8%] top-[22%] h-[68%] w-[34%] overflow-hidden rounded-2xl shadow-2xl transition-transform duration-700 group-hover:translate-y-2">
                <Image src={c.side} alt="" fill sizes="20vw" className="object-cover" />
              </div>
              <span className="lux-label absolute bottom-4 left-5 rounded-full bg-black/60 px-3 py-1.5 text-[0.6rem] text-stone backdrop-blur">{c.tag}</span>
            </div>
            <div className="flex items-center justify-between p-6 sm:p-8">
              <div>
                <p className="text-2xl font-semibold">{c.title}</p>
                <p className="text-muted">View project</p>
              </div>
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sand transition-colors group-hover:bg-brick group-hover:text-white">→</span>
            </div>
          </Link>
        </InView>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* D. Moving strip (kovsk "brands we've worked with")                   */
/* ------------------------------------------------------------------ */
const WORDS = ["Kitchens", "Bathrooms", "Basements", "Decks", "Tile", "Flooring", "Painting", "Built-ins", "Closets", "Framing", "Drywall", "Additions"];

export function IdeaStrip() {
  const row = (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {WORDS.map((w) => (
        <span key={w} className="flex items-center gap-10">
          <span className="font-display text-5xl italic text-ink/80 sm:text-7xl">{w}</span>
          <span className="text-2xl text-brick" aria-hidden="true">✦</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className="overflow-hidden border-y border-line py-8">
      <p className="mb-6 text-center text-muted">Everything we build, under one roof</p>
      <div className="strip-track flex w-max">
        {row}
        <div aria-hidden="true" className="flex">
          {row}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* E. Closing call to action (kovsk "Start with one conversation")      */
/* ------------------------------------------------------------------ */
export function IdeaFinalCta() {
  return (
    <InView className="lux-rise relative overflow-hidden rounded-[2rem] bg-ink px-6 py-16 text-center text-cream sm:px-10 sm:py-24">
      <div className="dot-grid absolute inset-0" />
      <div className="absolute left-1/2 top-0 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-brick/30 blur-[100px]" />
      <div className="relative">
        <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm">
          <span className="h-2 w-2 rounded-full bg-[#34c759]" /> Free estimates across Georgia
        </p>
        <h2 className="mt-8 font-display text-5xl leading-[1.02] sm:text-8xl">
          Start with
          <br />
          <span className="mt-2 inline-block rounded-2xl bg-brick px-5 pb-2">
            <em>one phone call.</em>
          </span>
        </h2>
        <p className="mx-auto mt-8 max-w-lg text-cream/70">Tell us about your project. We&apos;ll come out, take a look, and give you an honest price.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {SITE.phones.map((ph) => (
            <a key={ph.href} href={ph.href} className="btn btn-glass">
              {ph.label}
            </a>
          ))}
          <Link href="/contact/" className="btn btn-red lux-shine">
            Request an estimate
          </Link>
        </div>
      </div>
    </InView>
  );
}

/* ------------------------------------------------------------------ */
/* F. Floating call button on phones (kovsk "Talk with our team" pill)  */
/* ------------------------------------------------------------------ */
export function IdeaFloatingCall() {
  return (
    <div className="mx-auto w-full max-w-sm rounded-[2.5rem] border-8 border-ink bg-cream p-3 shadow-2xl">
      <div className="relative h-[26rem] overflow-hidden rounded-[1.8rem] bg-sand">
        <Image src="/images/bathrooms/freestanding-tub-window.jpg" alt="" fill sizes="24rem" className="object-cover opacity-80" />
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 rounded-full bg-ink/90 p-1.5 text-cream shadow-2xl backdrop-blur">
          <a href={SITE.phones[0].href} className="flex flex-1 items-center gap-2 rounded-full px-3 py-2 text-sm">
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-ink bg-[#34c759]" />
            </span>
            Call us
          </a>
          <Link href="/contact/" className="rounded-full bg-brick px-4 py-2.5 text-sm font-semibold">
            Free estimate
          </Link>
        </div>
      </div>
    </div>
  );
}
