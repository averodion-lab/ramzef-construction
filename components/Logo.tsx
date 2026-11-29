/** The Ramzef house mark, redrawn as a vector from the original logo: a red
 *  house with four dark tiles (deck stairs, bathtub, kitchen, hammer). Sharp at
 *  any size and transparent, so it sits on dark or light backgrounds. */
export function Mark({ className = "", title }: { className?: string; title?: string }) {
  const red = "#d32f2f";
  const tile = "#2a2a2a";
  const s = { fill: "none", stroke: red, strokeWidth: 2.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 120 110" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      {/* House: thick red outline with a dark window */}
      <path fillRule="evenodd" fill={red} d="M60 3 117 50h-12v57H15V50H3L60 3Zm0 19L27 49v49h66V49L60 22Z" />
      <path fill="#1c1c1c" d="M60 22 93 49v49H27V49L60 22Z" />
      {/* Four tiles */}
      {[
        [31, 47],
        [61, 47],
        [31, 73],
        [61, 73],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="28" height="22" rx="3" fill={tile} />
      ))}
      {/* 1. Deck railing and stairs */}
      <g transform="translate(31 47)" {...s}>
        <path d="M5 9h16M6 9v7M9.5 9v7M13 9v7M16.5 9v7M20 6v10" />
        <path d="M5 16h18M8 19l3-3M13 19l3-3M18 19l3-3" />
      </g>
      {/* 2. Bathtub */}
      <g transform="translate(61 47)" {...s}>
        <path d="M5 12h19v2a4 4 0 0 1-4 4h-11a4 4 0 0 1-4-4v-2Z" fill={red} />
        <path d="M8 12V6a2.5 2.5 0 0 1 5 0M9 18l-1 2M20 18l1 2" />
      </g>
      {/* 3. Kitchen: hood over cabinets */}
      <g transform="translate(31 73)" {...s}>
        <path d="M12 3h4v3l4 3H8l4-3V3Z" fill={red} />
        <rect x="5" y="12" width="18" height="7" fill={red} />
        <path d="M11 12v7M17 12v7" stroke={tile} strokeWidth="1.4" />
      </g>
      {/* 4. Hammer */}
      <g transform="translate(61 73)">
        <path d="M8 19 18 8" stroke={red} strokeWidth="3" strokeLinecap="round" />
        <path d="M14.5 4.5 19 2l4 4-2.5 4.5-6-6Z" fill={red} />
      </g>
    </svg>
  );
}

/** Mark plus the RAMZEF / CONSTRUCTION wordmark, as on the original logo. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <Mark className="h-10 w-auto shrink-0" />
      <span className="leading-none">
        <span className="block font-sans text-lg font-bold tracking-[0.24em] text-stone sm:text-xl">RAMZEF</span>
        <span className="mt-1 block text-[0.55rem] font-semibold tracking-[0.4em] text-brick-light">CONSTRUCTION</span>
      </span>
    </span>
  );
}
