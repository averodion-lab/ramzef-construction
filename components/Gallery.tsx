"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import InView from "./motion/InView";
import { CATEGORY_LABEL, PHOTOS, type Category } from "@/lib/site";

const FILTERS: (Category | "all")[] = ["all", "restoration", "kitchens", "bathrooms", "basements", "outdoor", "interiors", "exterior"];

/** The portfolio: filter by room (kept in the address as ?room=kitchens so
 *  links can point straight at a room), a masonry grid, and a full-screen
 *  viewer with arrow keys and swipe. */
export default function Gallery() {
  const params = useSearchParams();
  const router = useRouter();
  const fromUrl = params.get("room") as Category | null;
  const room: Category | "all" = fromUrl && fromUrl in CATEGORY_LABEL ? fromUrl : "all";
  const photos = room === "all" ? PHOTOS : PHOTOS.filter((p) => p.category === room);
  const [open, setOpen] = useState<number | null>(null);
  const [touchX, setTouchX] = useState<number | null>(null);

  const pick = (f: Category | "all") => {
    setOpen(null);
    router.replace(f === "all" ? "/portfolio/" : `/portfolio/?room=${f}`, { scroll: false });
  };

  const step = useCallback(
    (d: number) => setOpen((o) => (o === null ? o : (o + d + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = before;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, step]);

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by room">
        {FILTERS.map((f) => {
          const count = f === "all" ? PHOTOS.length : PHOTOS.filter((p) => p.category === f).length;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={room === f}
              onClick={() => pick(f)}
              className={`rounded-full px-4 py-2.5 text-sm font-medium transition-colors sm:px-5 sm:py-3 sm:text-base ${
                room === f ? "bg-ink text-cream" : "bg-sand hover:bg-line"
              }`}
            >
              {f === "all" ? "All" : CATEGORY_LABEL[f]} <span className="text-brick-light">{count}</span>
            </button>
          );
        })}
      </div>

      <div key={room} className="mt-10 columns-2 gap-3 sm:gap-4 lg:columns-3 lg:gap-5">
        {photos.map((p, i) => (
          <InView key={p.src} delay={(i % 3) * 100} className="lux-rise mb-3 break-inside-avoid sm:mb-4 lg:mb-5">
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="zoom-hover group relative block w-full overflow-hidden"
              aria-label={`Open photo: ${p.alt}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                width={1200}
                height={p.wide ? 900 : 1600}
                sizes="(min-width:1024px) 33vw, 50vw"
                className="h-auto w-full"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4 text-left text-cream opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="lux-label block text-[0.6rem] text-stone">{CATEGORY_LABEL[p.category]}</span>
                <span className="mt-1 block text-sm">{p.alt}</span>
              </span>
            </button>
          </InView>
        ))}
      </div>

      {open !== null && photos[open] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-50 flex flex-col bg-black/95 text-cream"
          onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX === null) return;
            const dx = e.changedTouches[0].clientX - touchX;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            setTouchX(null);
          }}
        >
          <div className="flex items-center justify-between px-5 py-4">
            <p className="lux-label tabular-nums">
              {String(open + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
            </p>
            <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="flex h-11 w-11 items-center justify-center border border-cream/40">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </button>
          </div>
          <div className="relative flex-1">
            <Image key={photos[open].src} src={photos[open].src} alt={photos[open].alt} fill sizes="100vw" className="pop-in object-contain" />
            {[-1, 1].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => step(d)}
                aria-label={d < 0 ? "Previous photo" : "Next photo"}
                className={`absolute top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center border border-cream/30 bg-black/40 transition-colors hover:bg-brick sm:flex ${
                  d < 0 ? "left-5" : "right-5"
                }`}
              >
                <svg width="10" height="18" viewBox="0 0 10 18" fill="none" aria-hidden="true" className={d < 0 ? "" : "rotate-180"}>
                  <path d="M9 1 1 9l8 8" stroke="currentColor" strokeWidth="1.3" />
                </svg>
              </button>
            ))}
          </div>
          <p className="px-5 py-5 text-center text-sm text-cream/80">{photos[open].alt}</p>
        </div>
      )}
    </>
  );
}
