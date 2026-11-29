"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import InView from "./motion/InView";

const POINTS = [
  { name: "Craftsmanship", text: "Quality you can rely on, down to the last tile and trim piece.", angle: -60 },
  { name: "Custom", text: "Every space personalized to your taste and the way you live.", angle: 30 },
  { name: "Reliable", text: "On time, professional, and a phone call away.", angle: 140 },
  { name: "Family", text: "A family business that treats your home like our own.", angle: 220 },
];
const R = 110; // circle radius in drawing units (the drawing is 320 wide)

/** "Built on four things": a thin circle draws itself over a dark photo, with
 *  four values around the logo name. It cycles through them; hovering or
 *  focusing a label picks one. */
export default function Values() {
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const current = picked ?? active;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % POINTS.length), 3200);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative flex items-center justify-center overflow-hidden px-5 py-16 text-center text-cream sm:min-h-[70svh] sm:py-20">
      <Image src="/images/basements/basement-kitchen-bar.jpg" alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/65 to-black/85" />
      <InView className="values relative w-full max-w-3xl">
        <p className="lux-label lux-rise text-stone">Our promise</p>
        <h2 className="lux-rise mt-5 font-display text-5xl leading-tight sm:text-7xl">
          Built on <em className="text-brick-light">four things.</em>
        </h2>
        <p className="lux-rise mt-4 text-cream/80">Unmatched craftsmanship and attention to detail, on every job.</p>

        <div className="relative mx-auto mt-10 aspect-square w-[80%] max-w-[26rem] sm:w-full lg:max-w-[24rem]">
          <svg viewBox="-160 -160 320 320" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            <circle r={R} fill="none" stroke="rgba(247,244,239,0.5)" strokeWidth="1" className="values-ring" pathLength={1} />
            {POINTS.map((pt, i) => {
              const a = (pt.angle * Math.PI) / 180;
              const on = i === current;
              return (
                <g key={pt.name} transform={`translate(${(R * Math.cos(a)).toFixed(2)} ${(R * Math.sin(a)).toFixed(2)})`}>
                  {on && <circle r="11" fill="none" stroke="#e53935" strokeOpacity="0.7" className="values-pulse" />}
                  <circle r={on ? 5 : 3.5} fill={on ? "#e53935" : "#f7f4ef"} className="transition-all duration-500" />
                </g>
              );
            })}
          </svg>
          {POINTS.map((pt, i) => {
            const a = (pt.angle * Math.PI) / 180;
            const x = 50 + ((R + 46) / 320) * 100 * Math.cos(a);
            const y = 50 + ((R + 30) / 320) * 100 * Math.sin(a);
            return (
              <button
                key={pt.name}
                type="button"
                aria-pressed={i === current}
                onMouseEnter={() => setPicked(i)}
                onMouseLeave={() => setPicked(null)}
                onFocus={() => setPicked(i)}
                onBlur={() => setPicked(null)}
                onClick={() => setPicked(i)}
                className={`lux-label absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap px-2 py-3 font-semibold transition-[opacity,color] duration-500 [text-shadow:0_1px_10px_rgba(0,0,0,0.75)] ${
                  i === current ? "text-brick-light opacity-100" : "text-cream opacity-90"
                }`}
                style={{ left: `${x.toFixed(2)}%`, top: `${y.toFixed(2)}%` }}
              >
                {pt.name}
              </button>
            );
          })}
          <div className="absolute left-1/2 top-1/2 w-40 -translate-x-1/2 -translate-y-1/2 sm:w-48">
            <p className="font-sans text-xl font-semibold tracking-[0.3em] text-stone sm:text-2xl">RAMZEF</p>
            <p key={current} className="values-text mt-2 text-xs leading-relaxed text-cream/80" aria-live="polite">
              {POINTS[current].text}
            </p>
          </div>
        </div>

        <p className="lux-rise mt-10 font-display text-xl italic text-cream/85">Building homes, creating dreams.</p>
      </InView>
    </section>
  );
}
