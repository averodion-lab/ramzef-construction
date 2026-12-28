"use client";

/* Layout ideas, shown on Ramzef content so the owner can pick which ones go on
   the real site. Only used by the private /design-ideas/ preview page. */

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { Mark } from "@/components/Logo";
import InView from "@/components/motion/InView";
import { PHOTOS, REVIEWS, SERVICES, serviceUrl, SITE } from "@/lib/site";

function Stars() {
  return (
    <span className="flex gap-0.5 text-[#f4b400]" aria-label="5 out of 5 stars" role="img">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
        </svg>
      ))}
    </span>
  );
}

/* ---------- 1. Trust strip under the top photo ---------- */
export function IdeaTrustStrip() {
  const items = [
    <span key="g" className="flex items-center gap-2">
      <Stars /> <strong className="font-semibold">{REVIEWS.length} Google reviews</strong>
    </span>,
    "Family-owned",
    "Free estimates",
    "Customers for 15+ years",
    "Atlanta & all of Georgia",
  ];
  return (
    <div className="overflow-hidden rounded-[2rem]">
      <div className="relative h-56 sm:h-72">
        <Image src="/images/hero/deck-house-forest.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/20" />
        <p className="absolute bottom-6 left-6 font-display text-3xl text-cream sm:bottom-10 sm:left-10 sm:text-5xl">
          Transform your home, <span className="text-brick-light">built with care.</span>
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 bg-ink px-5 py-4 text-sm text-cream sm:gap-x-10">
        {items.map((it, i) => (
          <span key={i} className="flex items-center gap-6 sm:gap-10">
            {i > 0 && <span className="hidden h-1 w-1 rounded-full bg-brick-light sm:block" aria-hidden="true" />}
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- 2. Project story page ---------- */
export function IdeaProjectStory() {
  const imgs = PHOTOS.filter((p) => p.category === "restoration");
  return (
    <article className="overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_80px_-40px_rgba(0,0,0,0.35)]">
      <div className="relative h-72 sm:h-96">
        <Image src="/images/restoration/after-built-in-cabinets.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
        <div className="absolute inset-x-6 bottom-6 text-cream sm:inset-x-10 sm:bottom-10">
          <p className="lux-label text-stone">Project story · Historic restoration</p>
          <h3 className="mt-3 font-display text-4xl leading-tight sm:text-6xl">
            A late-1800s home, <span className="text-brick-light">brought back.</span>
          </h3>
        </div>
      </div>
      <dl className="grid grid-cols-2 border-b border-line sm:grid-cols-4">
        {[
          ["Built", "Late 1800s"],
          ["Location", "Georgia"],
          ["Scope", "Restoration"],
          ["Rooms", "Hall, bathrooms"],
        ].map(([k, v]) => (
          <div key={k} className="border-line p-5 even:border-l sm:border-l sm:first:border-l-0">
            <dt className="lux-label text-[0.6rem] text-muted">{k}</dt>
            <dd className="mt-1 font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-2">
        <div>
          <p className="lux-label text-brick">The challenge</p>
          <p className="mt-3 leading-relaxed text-bark">
            Behind the walls were original boards, old framing and a century of repairs. Every decision had to respect the house.
          </p>
        </div>
        <div>
          <p className="lux-label text-brick">What we did</p>
          <p className="mt-3 leading-relaxed text-bark">
            Opened the walls, then rebuilt with custom built-ins, wainscoting and bathrooms with subway tile, marble and basketweave floors.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 px-6 pb-6 sm:gap-3 sm:px-10 sm:pb-10">
        {imgs.slice(1, 4).map((p) => (
          <div key={p.src} className="relative aspect-[3/4] overflow-hidden rounded-2xl">
            <Image src={p.src} alt={p.alt} fill sizes="25vw" className="object-cover" />
          </div>
        ))}
      </div>
    </article>
  );
}

/* ---------- 3. Services drop-down menu ---------- */
const ICON: Record<string, string> = {
  kitchens: "M4 10h16v10H4zM4 14h16M9 10v10M12 3v4M8 5h8l1 5H7z",
  bathrooms: "M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-2ZM6 12V6a2 2 0 0 1 4 0",
  basements: "M3 10 12 4l9 7M5 10v10h14V10M9 20v-5h6v5",
  outdoor: "M3 14h18M4 14V9M8 14V9M12 14V9M16 14V9M20 14V9M3 9h18",
  interiors: "M4 20V8l8-5 8 5v12M4 20h16M9 20v-6h6v6",
  exterior: "M3 11 12 4l9 7M5 10v10h14V10M8 20v-4h3v4",
  restoration: "M4 21V9l8-6 8 6v12M4 21h16M8 21v-7h8v7",
};

export function IdeaServicesMenu() {
  const [open, setOpen] = useState(true);
  return (
    <div className="overflow-hidden rounded-[2rem] bg-sand">
      <div className="flex items-center justify-between bg-ink px-6 py-4 text-cream">
        <span className="font-semibold tracking-[0.25em]">RAMZEF</span>
        <nav className="flex items-center gap-7 text-xs tracking-[0.3em]">
          <button type="button" onClick={() => setOpen((o) => !o)} onMouseEnter={() => setOpen(true)} className="flex items-center gap-1.5 text-brick-light" aria-expanded={open}>
            SERVICES
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className={`transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true">
              <path d="m1 1 4 4 4-4" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </button>
          <span className="hidden sm:inline">PORTFOLIO</span>
          <span className="hidden sm:inline">ABOUT</span>
          <span className="hidden sm:inline">CONTACT</span>
        </nav>
      </div>
      <div className={`grid transition-[grid-template-rows] duration-500 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <div className="grid gap-6 bg-white p-6 sm:p-8 lg:grid-cols-[1fr_17rem]">
            <ul className="grid gap-2 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={serviceUrl(s)} className="group flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-sand">
                    <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                      <Image src={s.image.src} alt="" fill sizes="56px" className="object-cover" />
                    </span>
                    <span>
                      <span className="flex items-center gap-2 font-semibold group-hover:text-brick">
                        <svg viewBox="0 0 24 24" className="h-4 w-4 text-brick" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                          <path d={ICON[s.category]} />
                        </svg>
                        {s.title}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted">{s.short}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="relative hidden overflow-hidden rounded-2xl bg-ink p-6 text-cream lg:block">
              <Image src="/images/kitchens/cherry-kitchen-island.jpg" alt="" fill sizes="17rem" className="object-cover opacity-40" />
              <div className="relative">
                <p className="lux-label text-stone">Free estimate</p>
                <p className="mt-3 font-display text-2xl leading-tight">Not sure where to start?</p>
                <p className="mt-2 text-sm text-cream/75">Call {SITE.phones[0].label}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="px-6 py-4 text-center text-xs text-muted">Hover or tap &ldquo;Services&rdquo; to open and close the menu.</p>
    </div>
  );
}

/* ---------- 4. Hover-reveal service list ---------- */
export function IdeaHoverReveal() {
  const box = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  return (
    <div
      ref={box}
      className="relative rounded-[2rem] bg-ink px-6 py-6 text-cream sm:px-10 sm:py-8"
      onMouseMove={(e) => {
        const r = box.current!.getBoundingClientRect();
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
      onMouseLeave={() => setHover(null)}
    >
      <ul>
        {SERVICES.map((s, i) => (
          <li key={s.slug} className="border-b border-white/10 last:border-0">
            <Link href={serviceUrl(s)} onMouseEnter={() => setHover(i)} className="group flex items-center gap-4 py-4 sm:py-5">
              <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg sm:hidden">
                <Image src={s.image.src} alt="" fill sizes="48px" className="object-cover" />
              </span>
              <span className="text-sm text-brick-light">0{i + 1}</span>
              <span className={`font-display text-3xl transition-[color,transform] duration-300 sm:text-6xl ${hover === i ? "translate-x-3 text-brick-light" : ""}`}>
                {s.title}
              </span>
              <span className="ml-auto hidden text-sm text-cream/50 lg:block">{s.short}</span>
            </Link>
          </li>
        ))}
      </ul>
      {/* Floating photo that follows the cursor (mouse only) */}
      <div
        className="pointer-events-none absolute z-10 hidden h-64 w-52 overflow-hidden rounded-2xl shadow-2xl transition-opacity duration-300 sm:block"
        style={{ left: pos.x + 24, top: pos.y - 128, opacity: hover === null ? 0 : 1, transform: `rotate(${hover === null ? 0 : -4}deg)` }}
        aria-hidden="true"
      >
        {SERVICES.map((s, i) => (
          <Image key={s.slug} src={s.image.src} alt="" fill sizes="208px" className={`object-cover transition-opacity duration-300 ${hover === i ? "opacity-100" : "opacity-0"}`} />
        ))}
      </div>
    </div>
  );
}

/* ---------- 5. Step-by-step estimate form ---------- */
const ROOMS = ["Kitchen", "Bathroom", "Basement", "Deck / porch", "Interior", "Exterior", "Restoration", "Not sure yet"];
const SIZES = [
  ["Small update", "Paint, fixtures, repairs"],
  ["Remodel", "New cabinets, tile, counters"],
  ["Full renovation", "Down to the studs"],
];

export function IdeaStepForm() {
  const [step, setStep] = useState(0);
  const [rooms, setRooms] = useState<string[]>([]);
  const [size, setSize] = useState<number | null>(null);
  const labels = ["Your project", "Size", "Your details"];
  return (
    <div className="overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_80px_-40px_rgba(0,0,0,0.35)]">
      <div className="flex items-center gap-3 border-b border-line px-6 py-5 sm:px-10">
        {labels.map((l, i) => (
          <span key={l} className="flex flex-1 items-center gap-2 text-xs sm:text-sm">
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${i <= step ? "bg-brick text-white" : "bg-sand text-muted"}`}>{i + 1}</span>
            <span className={`hidden sm:inline ${i === step ? "font-semibold" : "text-muted"}`}>{l}</span>
            {i < 2 && <span className={`h-px flex-1 ${i < step ? "bg-brick" : "bg-line"}`} />}
          </span>
        ))}
      </div>
      <div className="p-6 sm:p-10">
        {step === 0 && (
          <>
            <p className="font-display text-3xl">What would you like to build?</p>
            <p className="mt-1 text-sm text-muted">Pick one or more.</p>
            <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {ROOMS.map((r) => {
                const on = rooms.includes(r);
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRooms((x) => (on ? x.filter((y) => y !== r) : [...x, r]))}
                    className={`rounded-2xl border px-4 py-4 text-left text-sm font-medium transition-colors ${on ? "border-brick bg-brick/10 text-brick-dark" : "border-line hover:border-ink"}`}
                  >
                    {on ? "✓ " : ""}
                    {r}
                  </button>
                );
              })}
            </div>
          </>
        )}
        {step === 1 && (
          <>
            <p className="font-display text-3xl">How big is the job?</p>
            <div className="mt-6 grid gap-2 sm:grid-cols-3">
              {SIZES.map(([t, d], i) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSize(i)}
                  className={`rounded-2xl border p-5 text-left transition-colors ${size === i ? "border-brick bg-brick/10" : "border-line hover:border-ink"}`}
                >
                  <span className="block font-semibold">{t}</span>
                  <span className="mt-1 block text-sm text-muted">{d}</span>
                </button>
              ))}
            </div>
          </>
        )}
        {step === 2 && (
          <>
            <p className="font-display text-3xl">Where can we reach you?</p>
            <p className="mt-1 text-sm text-muted">
              {rooms.join(", ") || "Your project"}
              {size !== null ? ` · ${SIZES[size][0]}` : ""}
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <input className="field" placeholder="Your name" aria-label="Your name" />
              <input className="field" placeholder="Phone" aria-label="Phone" />
              <input className="field sm:col-span-2" placeholder="City" aria-label="City" />
            </div>
          </>
        )}
        <div className="mt-8 flex items-center justify-between">
          <button type="button" onClick={() => setStep((s) => Math.max(0, s - 1))} className={`text-sm font-medium underline ${step === 0 ? "invisible" : ""}`}>
            Back
          </button>
          {step < 2 ? (
            <button type="button" onClick={() => setStep((s) => s + 1)} className="btn btn-dark">
              Next →
            </button>
          ) : (
            <button type="button" onClick={() => setStep(0)} className="btn btn-red">
              Send request (preview)
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- 6. Founder quote band ---------- */
export function IdeaFounderQuote() {
  return (
    <InView className="lux-rise grid overflow-hidden rounded-[2rem] bg-ink text-cream lg:grid-cols-[0.9fr_1.1fr]">
      <div className="relative aspect-[4/3] lg:aspect-auto">
        <Image src="/images/story/family-early-days.jpg" alt="The founder with family in the early days" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
      </div>
      <div className="flex flex-col justify-center p-8 sm:p-14">
        <span className="font-display text-8xl leading-none text-brick-light" aria-hidden="true">
          &ldquo;
        </span>
        <blockquote className="-mt-6 font-display text-3xl leading-snug sm:text-4xl">
          My wife and my children were, and still are, <span className="text-brick-light">the reason I never gave up.</span>
        </blockquote>
        <p className="lux-label mt-8 text-stone">The founder · {SITE.name}</p>
        <Link href="/about/" className="tap lux-label mt-6 self-start border-b border-cream/60 pb-1">
          Read our story
        </Link>
      </div>
    </InView>
  );
}

/* ---------- 7. Oversized footer name ---------- */
export function IdeaBigFooter() {
  return (
    <div className="overflow-hidden rounded-[2rem] bg-ink text-cream">
      <div className="flex flex-wrap items-start justify-between gap-6 px-6 pt-10 sm:px-10">
        <div className="flex items-center gap-3">
          <Mark className="h-10 w-auto" />
          <p className="font-display text-xl text-cream/75">Building homes, creating dreams.</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream/75">
          {["Services", "Portfolio", "About", "Contact"].map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
        <div className="text-sm">
          {SITE.phones.map((p) => (
            <p key={p.href}>{p.label}</p>
          ))}
        </div>
      </div>
      <p
        className="select-none px-4 pb-2 pt-8 text-center font-sans font-bold leading-[0.8] tracking-[-0.02em] text-transparent [-webkit-text-stroke:1px_rgba(216,194,164,0.45)]"
        style={{ fontSize: "clamp(4rem, 21vw, 19rem)" }}
        aria-hidden="true"
      >
        RAMZEF
      </p>
      <div className="flex justify-between border-t border-white/10 px-6 py-4 text-xs text-cream/60 sm:px-10">
        <span>
          © {new Date().getFullYear()} {SITE.name} LLC
        </span>
        <span>{SITE.areaShort}</span>
      </div>
    </div>
  );
}
