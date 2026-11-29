import Link from "next/link";
import InView from "./motion/InView";
import TwoTone from "./motion/TwoTone";
import { AREA_REGIONS, SITE } from "@/lib/site";

/* Schematic highways through Atlanta (a diagram, not a real map). Light runs
   along them; the metro pin pulses. */
const ROADS = [
  { d: "M300 205 C290 150 300 110 285 40 S270 -10 260 -20", label: "I-575 / I-75 N", lx: 222, ly: 120 },
  { d: "M300 205 C340 170 400 140 470 90 S560 40 620 20", label: "I-85 N", lx: 505, ly: 112 },
  { d: "M300 205 C350 210 430 225 520 230 S600 236 640 240", label: "I-20 E", lx: 520, ly: 215 },
  { d: "M300 205 C250 210 170 215 90 228 S10 240 -20 244", label: "I-20 W", lx: 60, ly: 212 },
  { d: "M300 205 C310 260 315 320 330 380 S350 450 360 480", label: "I-75 S", lx: 342, ly: 300 },
  { d: "M300 205 C260 240 220 280 160 330 S80 400 40 460", label: "I-85 S", lx: 150, ly: 312 },
];

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-brick-light" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/** "Based in Georgia" (after kovsk.com's Nashville map): contact details on
 *  the left, a glowing schematic of the service area on the right. */
export default function ServiceArea() {
  return (
    <section className="overflow-hidden bg-[#0f0e0d] text-cream">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <InView className="lux-rise">
          <p className="lux-label text-stone">Where we work</p>
          <TwoTone first="Serving all" second="of Georgia." dark className="mt-5 text-5xl sm:text-7xl" />
          <p className="mt-6 max-w-md leading-relaxed text-cream/65">
            From the Atlanta metro up into North Georgia and down through South Georgia, our crew comes to you.
          </p>
          <ul className="mt-9 space-y-4">
            {SITE.phones.map((ph) => (
              <li key={ph.href} className="flex items-center gap-4">
                <Icon d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                <a href={ph.href} className="text-lg transition-colors hover:text-brick-light">
                  {ph.label}
                </a>
              </li>
            ))}
            <li className="flex items-center gap-4">
              <Icon d="M3 6h18v12H3zM3 7l9 6 9-6" />
              <a href={`mailto:${SITE.email}`} className="break-all text-lg transition-colors hover:text-brick-light">
                {SITE.email}
              </a>
            </li>
            <li className="flex items-center gap-4">
              <Icon d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12ZM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
              <span className="text-lg text-cream/85">{SITE.area}</span>
            </li>
          </ul>
          <Link href="/contact/" className="btn btn-red lux-shine mt-10">
            Get a free estimate
          </Link>
        </InView>

        <InView className="lux-rise relative aspect-[600/440] overflow-hidden rounded-3xl border border-white/10 bg-[#141211]" delay={150}>
          <svg viewBox="0 0 600 440" className="absolute inset-0 h-full w-full" role="img" aria-label="Diagram of our service area: North Georgia, the Atlanta metro and South Georgia">
            <defs>
              <pattern id="area-dots" width="18" height="18" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="1" fill="rgba(255,255,255,0.07)" />
              </pattern>
              <radialGradient id="area-glow">
                <stop offset="0" stopColor="#e53935" stopOpacity="0.45" />
                <stop offset="1" stopColor="#e53935" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="600" height="440" fill="url(#area-dots)" />
            {/* Region bands */}
            <path d="M0 140 C150 120 450 125 600 140" stroke="rgba(216,194,164,0.18)" strokeDasharray="4 6" fill="none" />
            <path d="M0 290 C150 275 450 280 600 292" stroke="rgba(216,194,164,0.18)" strokeDasharray="4 6" fill="none" />
            <circle cx="300" cy="205" r="140" fill="url(#area-glow)" />
            {ROADS.map((r) => (
              <g key={r.label}>
                <path d={r.d} stroke="rgba(229,57,53,0.25)" strokeWidth="2" fill="none" />
                <path d={r.d} stroke="#e53935" strokeWidth="2" fill="none" className="area-flow" pathLength={100} />
                <text x={r.lx} y={r.ly} fill="rgba(247,244,239,0.45)" fontSize="10" letterSpacing="1.5">
                  {r.label}
                </text>
              </g>
            ))}
            {/* Perimeter loop */}
            <ellipse cx="300" cy="205" rx="62" ry="54" stroke="rgba(229,57,53,0.55)" strokeWidth="1.5" fill="none" />
            {AREA_REGIONS.map((r) =>
              r.main ? (
                <g key={r.name}>
                  <circle cx={r.x} cy={r.y} r="22" fill="none" stroke="#e53935" strokeOpacity="0.6" className="area-pulse" />
                  <circle cx={r.x} cy={r.y} r="7" fill="#fff" stroke="#e53935" strokeWidth="3" />
                </g>
              ) : (
                <g key={r.name}>
                  <circle cx={r.x} cy={r.y} r="4" fill="#d8c2a4" />
                  <text x={r.x + 12} y={r.y + 4} fill="#d8c2a4" fontSize="12" letterSpacing="3">
                    {r.name.toUpperCase()}
                  </text>
                  <text x={r.x + 12} y={r.y + 20} fill="rgba(247,244,239,0.45)" fontSize="10">
                    {r.note}
                  </text>
                </g>
              ),
            )}
          </svg>
          {/* Label card for the metro, like a map tooltip */}
          <div className="absolute left-[56%] top-[36%] rounded-xl border border-white/10 bg-black/70 px-4 py-3 backdrop-blur-md">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <span className="h-2 w-2 rounded-full bg-brick-light" />
              {SITE.name}
            </p>
            <p className="mt-0.5 pl-4 text-xs text-cream/60">Atlanta Metro · North &amp; South GA</p>
          </div>
        </InView>
      </div>
    </section>
  );
}
