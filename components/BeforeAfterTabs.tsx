"use client";

import { useState } from "react";
import BeforeAfter from "./BeforeAfter";
import { PAIRS, type Pair } from "@/lib/before-after";

/** Tabs to pick a before/after pair, and the drag-to-compare slider. */
export default function BeforeAfterTabs({ className = "", pairs = PAIRS }: { className?: string; pairs?: Pair[] }) {
  const [i, setI] = useState(0);
  const p = pairs[i];
  return (
    <div className={className}>
      <div className={`mb-4 flex flex-wrap gap-2 ${pairs.length < 2 ? "hidden" : ""}`} role="group" aria-label="Choose a project">
        {pairs.map((x, j) => (
          <button
            key={x.tab}
            type="button"
            aria-pressed={i === j}
            onClick={() => setI(j)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${i === j ? "bg-ink text-cream" : "bg-sand hover:bg-line"}`}
          >
            {x.tab}
          </button>
        ))}
      </div>
      <BeforeAfter key={p.tab} before={p.before} after={p.after} alt={p.alt} className="aspect-[4/5] overflow-hidden rounded-3xl lg:aspect-square" />
      <p key={`t-${p.tab}`} className="values-text mt-4 text-sm leading-relaxed text-muted">
        {p.text}
      </p>
    </div>
  );
}
