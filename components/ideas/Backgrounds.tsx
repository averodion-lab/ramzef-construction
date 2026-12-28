"use client";

/* Background layer ideas: decorative layers behind a normal section, so the
   owner can compare them on the same content. Only used by /design-ideas/. */

import type { ReactNode } from "react";
import { Mark } from "@/components/Logo";
import InView from "@/components/motion/InView";
import useScrollProgress from "@/components/motion/useScrollProgress";

/** The same sample content shown on top of every background. */
function Sample({ dark = false }: { dark?: boolean }) {
  const muted = dark ? "text-cream/70" : "text-muted";
  return (
    <div className="relative mx-auto max-w-5xl px-6 py-20 sm:px-10 sm:py-28">
      <p className={`lux-label ${dark ? "text-stone" : "text-brick"}`}>What we do</p>
      <h3 className="mt-5 font-display text-5xl leading-[1.05] sm:text-6xl">
        One crew, <span className={dark ? "text-brick-light" : "text-brick"}>every room.</span>
      </h3>
      <p className={`mt-5 max-w-lg leading-relaxed ${muted}`}>Kitchens, bathrooms, basements and decks by a family business that treats your home like our own.</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {[
          ["Kitchens", "Cabinets, counters and islands."],
          ["Bathrooms", "Walk-in showers, tubs and tile."],
          ["Basements", "Bars, media rooms and saunas."],
        ].map(([t, d]) => (
          <div key={t} className={`rounded-2xl p-5 backdrop-blur-sm ${dark ? "bg-white/5 ring-1 ring-white/10" : "bg-white/70 ring-1 ring-line"}`}>
            <p className="font-semibold">{t}</p>
            <p className={`mt-1 text-sm ${muted}`}>{d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Frame({ dark = false, children }: { dark?: boolean; children: ReactNode }) {
  return <div className={`relative overflow-hidden rounded-[2rem] ${dark ? "bg-ink text-cream" : "bg-cream text-ink ring-1 ring-line"}`}>{children}</div>;
}

/* ---------- A. Blueprint grid with dimension marks ---------- */
export function BgBlueprint({ dark = false }: { dark?: boolean }) {
  const line = dark ? "rgba(247,244,239,0.06)" : "rgba(26,26,26,0.05)";
  const major = dark ? "rgba(247,244,239,0.11)" : "rgba(26,26,26,0.09)";
  const mark = dark ? "rgba(216,194,164,0.55)" : "rgba(198,40,40,0.45)";
  return (
    <Frame dark={dark}>
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(${major} 1px, transparent 1px), linear-gradient(90deg, ${major} 1px, transparent 1px), linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
          backgroundSize: "120px 120px, 120px 120px, 24px 24px, 24px 24px",
          maskImage: "radial-gradient(ellipse 85% 80% at 60% 40%, black 30%, transparent 100%)",
        }}
        aria-hidden="true"
      />
      {/* Dimension line across the top and a corner square, like a drawing sheet */}
      <svg className="absolute inset-x-8 top-6 h-8 w-[calc(100%-4rem)]" aria-hidden="true">
        <line x1="0" y1="16" x2="100%" y2="16" stroke={mark} strokeWidth="1" />
        <line x1="0.5" y1="6" x2="0.5" y2="26" stroke={mark} />
        <line x1="99.9%" y1="6" x2="99.9%" y2="26" stroke={mark} />
        <text x="50%" y="11" textAnchor="middle" fontSize="10" letterSpacing="3" fill={mark}>
          24&apos; - 6&quot;
        </text>
      </svg>
      <svg className="absolute bottom-6 right-6 h-24 w-24" viewBox="0 0 96 96" aria-hidden="true">
        <rect x="0.5" y="0.5" width="95" height="95" fill="none" stroke={mark} />
        <path d="M0 96 96 0" stroke={mark} />
        <circle cx="48" cy="48" r="20" fill="none" stroke={mark} strokeDasharray="3 4" />
      </svg>
      <Sample dark={dark} />
    </Frame>
  );
}

/* ---------- B. House line drawing that draws itself ---------- */
const HOUSE = [
  "M40 360 V170 L220 40 L400 170 V360", // walls and roof
  "M10 190 L220 30 L430 190", // roof overhang
  "M90 360 V270 H150 V360", // door
  "M190 210 h70 v60 h-70 z M225 210 v60 M190 240 h70", // window
  "M300 210 h70 v60 h-70 z M335 210 v60 M300 240 h70", // window
  "M90 220 h50 v40 h-50 z", // small window
  "M330 70 V30 h30 v67", // chimney
  "M0 360 H460", // ground
  "M60 360 v-12 h120 v12 M70 348 v-12 h100 v12", // steps
];
const PLAN = ["M20 20 H260 V200 H20 Z", "M140 20 V120 H260", "M20 120 H100", "M100 120 a30 30 0 0 1 30 -30", "M180 200 v-40 a40 40 0 0 1 40 40", "M60 20 v40"];

export function BgLineDrawing({ dark = false }: { dark?: boolean }) {
  const [ref, p] = useScrollProgress<HTMLDivElement>();
  const stroke = dark ? "rgba(216,194,164,0.35)" : "rgba(198,40,40,0.28)";
  return (
    <div ref={ref}>
      <Frame dark={dark}>
        <InView className="draw absolute inset-0" style={{ transform: `translateY(${(0.5 - p) * 40}px)` }}>
          <svg viewBox="0 0 460 380" className="absolute -right-10 bottom-0 h-[95%] w-auto opacity-90" aria-hidden="true">
            {HOUSE.map((d) => (
              <path key={d} d={d} fill="none" stroke={stroke} strokeWidth="1.2" pathLength={1} className="draw-path" />
            ))}
          </svg>
          <svg viewBox="0 0 280 220" className="absolute left-6 top-6 hidden h-44 w-auto sm:block" aria-hidden="true">
            {PLAN.map((d) => (
              <path key={d} d={d} fill="none" stroke={stroke} strokeWidth="1" pathLength={1} className="draw-path" />
            ))}
          </svg>
        </InView>
        <Sample dark={dark} />
      </Frame>
    </div>
  );
}

/* ---------- C. Giant logo watermark ---------- */
export function BgWatermark({ dark = false }: { dark?: boolean }) {
  const [ref, p] = useScrollProgress<HTMLDivElement>();
  return (
    <div ref={ref}>
      <Frame dark={dark}>
        <div className="absolute -right-24 top-1/2 w-[34rem] -translate-y-1/2 sm:w-[44rem]" style={{ transform: `translateY(calc(-50% + ${(0.5 - p) * 60}px)) rotate(${(p - 0.5) * 8}deg)` }} aria-hidden="true">
          <Mark className={`h-auto w-full ${dark ? "opacity-[0.07]" : "opacity-[0.06]"}`} />
        </div>
        <p
          className={`pointer-events-none absolute -bottom-6 left-4 select-none font-sans font-bold leading-none tracking-[-0.03em] ${dark ? "text-white/[0.04]" : "text-ink/[0.04]"}`}
          style={{ fontSize: "clamp(5rem, 16vw, 13rem)" }}
          aria-hidden="true"
        >
          RAMZEF
        </p>
        <Sample dark={dark} />
      </Frame>
    </div>
  );
}

/* ---------- D. Floating layers (glow + panels at different speeds) ---------- */
export function BgLayers({ dark = false }: { dark?: boolean }) {
  const [ref, p] = useScrollProgress<HTMLDivElement>();
  const y = (speed: number) => ({ transform: `translateY(${(0.5 - p) * speed}px)` });
  return (
    <div ref={ref}>
      <Frame dark={dark}>
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-brick/25 blur-[90px]" style={y(60)} aria-hidden="true" />
        <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-stone/40 blur-[110px]" style={y(-40)} aria-hidden="true" />
        <div className={`absolute right-[8%] top-10 h-56 w-56 rotate-12 rounded-[2.5rem] ${dark ? "border border-white/10 bg-white/[0.03]" : "border border-line bg-white/50"}`} style={y(90)} aria-hidden="true" />
        <div className={`absolute bottom-12 right-[24%] h-32 w-32 -rotate-6 rounded-[1.75rem] ${dark ? "border border-brick/30 bg-brick/10" : "border border-brick/20 bg-brick/5"}`} style={y(-70)} aria-hidden="true" />
        <div className={`absolute right-[4%] top-[55%] h-20 w-20 rotate-45 rounded-2xl ${dark ? "bg-stone/10" : "bg-stone/30"}`} style={y(130)} aria-hidden="true" />
        <Sample dark={dark} />
      </Frame>
    </div>
  );
}

/* ---------- E. Contour lines ---------- */
function contour(i: number, w = 1200) {
  const base = 40 + i * 42;
  const pts: string[] = [];
  for (let x = 0; x <= w; x += 40) {
    const y = base + Math.sin(x / 170 + i * 0.6) * (18 + i * 1.5) + Math.sin(x / 63 + i) * 6;
    pts.push(`${x},${y.toFixed(1)}`);
  }
  return `M${pts.join(" L")}`;
}

export function BgContours({ dark = false }: { dark?: boolean }) {
  const [ref, p] = useScrollProgress<HTMLDivElement>();
  const stroke = dark ? "rgba(216,194,164,0.14)" : "rgba(26,26,26,0.08)";
  return (
    <div ref={ref}>
      <Frame dark={dark}>
        <svg viewBox="0 0 1200 700" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" style={{ transform: `translateY(${(0.5 - p) * 30}px)` }} aria-hidden="true">
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} d={contour(i)} fill="none" stroke={i % 5 === 2 ? (dark ? "rgba(229,57,53,0.35)" : "rgba(198,40,40,0.25)") : stroke} strokeWidth="1" />
          ))}
        </svg>
        <Sample dark={dark} />
      </Frame>
    </div>
  );
}
