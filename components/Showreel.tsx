"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export type ReelSlide = {
  title: string;
  kind: string; // small label, e.g. "Kitchen"
  /** A video clip (muted MP4) with its poster, or a photo. */
  video?: string;
  poster?: string;
  image?: string;
};

const PHOTO_SECONDS = 5; // how long a photo stays in the centre
const MAX_CLIP_SECONDS = 14; // long clips move on after this
const SCALE = 0.8; // each step away from the centre is 80% the size
const GAP = 0.08; // gap between cards, as a share of the centre card width
const FPS = 24;
/** Video files are not handled by <Image>, so add the site's base path (set
 *  when it is hosted in a sub-folder, like GitHub Pages) by hand. */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const asset = (p?: string) => (p ? BASE + p : undefined);

/** Distance in card widths from the centre to the card `d` steps away. */
function offset(d: number) {
  let x = 0;
  for (let k = 1; k <= Math.abs(d); k++) x += SCALE ** (k - 1) / 2 + GAP + SCALE ** k / 2;
  return Math.sign(d) * x;
}

function timecode(sec: number) {
  const f = Math.floor((sec % 1) * FPS);
  const s = Math.floor(sec);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `00:${pad(Math.floor(s / 60))}:${pad(s % 60)}:${pad(f)}`;
}

/** "Showreel" (after kovsk.com): portrait cards in a row that shrink and dim
 *  away from the centre. The centre card plays (video, or a slow zoom on a
 *  photo) with story-style progress dashes, then the reel moves on by itself.
 *  Arrows, a click on a side card, swipe, or the keyboard move it too. It only
 *  plays while on screen; with reduced motion it waits for the visitor. */
export default function Showreel({ slides, label = "Our work" }: { slides: ReelSlide[]; label?: string }) {
  const n = slides.length;
  // With few slides, show the list twice so both sides of the centre stay full.
  const display = useMemo(() => (n < 6 ? [...slides, ...slides] : slides), [slides, n]);
  const m = display.length;
  const [pos, setPos] = useState(0); // position in `display`
  const active = pos % n; // which real slide is playing
  const [progress, setProgress] = useState(0); // 0 → 1 through the current slide
  const [elapsed, setElapsed] = useState(0);
  const [visible, setVisible] = useState(false);
  const [still, setStill] = useState(false);
  const root = useRef<HTMLElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (d: number) => {
      setPos((p) => (p + d + m) % m);
      setProgress(0);
      setElapsed(0);
    },
    [m],
  );

  // Play only while the reel is on screen.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const first = requestAnimationFrame(() => setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches));
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => {
      cancelAnimationFrame(first);
      io.disconnect();
    };
  }, []);

  // Play the centre video, pause and rewind the rest.
  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === pos && visible && !still) {
        v.play().catch(() => {});
      } else {
        v.pause();
        if (i !== pos) v.currentTime = 0;
      }
    });
  }, [pos, visible, still]);

  // Drive the progress dashes and move on at the end of each slide.
  useEffect(() => {
    if (!visible || still) return;
    let frame = 0;
    let last = performance.now();
    let t = 0;
    const tick = (now: number) => {
      const slide = display[pos];
      const v = videos.current[pos];
      let length = PHOTO_SECONDS;
      if (slide.video && v) {
        length = Math.min(v.duration || MAX_CLIP_SECONDS, MAX_CLIP_SECONDS);
        t = v.currentTime;
      } else {
        t += (now - last) / 1000;
      }
      last = now;
      setElapsed(t);
      setProgress(Math.min(1, t / length));
      if (t >= length) {
        go(1);
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [pos, visible, still, display, go]);

  const current = slides[active];

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label={label}
      className="reel relative overflow-hidden rounded-[1.75rem] text-cream sm:rounded-[2.25rem]"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      {/* Top bar */}
      <div className="relative z-20 flex items-center justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-7">
        <p className="flex items-center gap-2.5 rounded-full border border-white/15 bg-black/30 px-4 py-2 text-xs font-medium backdrop-blur-sm sm:text-sm">
          <span className="reel-rec h-2 w-2 rounded-full bg-brick-light" aria-hidden="true" />
          Rec · {label}
        </p>
        <p className="hidden text-xs text-cream/60 sm:block sm:text-sm">Real projects · Georgia</p>
      </div>

      {/* Stage */}
      <div className="reel-stage relative h-[27rem] sm:h-[31rem] lg:h-[33rem]">
        {display.map((s, i) => {
          // Shortest way round the loop, so cards wrap at both ends.
          let d = i - pos;
          if (d > m / 2) d -= m;
          if (d < -m / 2) d += m;
          const far = Math.abs(d);
          const on = d === 0;
          return (
            <button
              key={s.title + i}
              type="button"
              tabIndex={on || far > 1 ? -1 : 0}
              aria-hidden={!on && far > 1}
              aria-label={on ? `${s.title}, now playing` : `Show ${s.title}`}
              onClick={() => !on && go(d)}
              className="reel-card absolute left-1/2 top-1/2 aspect-[9/16] overflow-hidden rounded-2xl bg-coal shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]"
              style={{
                transform: `translate(-50%, -50%) translateX(calc(var(--reel-w) * ${offset(d).toFixed(3)})) scale(${(SCALE ** far).toFixed(3)})`,
                zIndex: 10 - far,
                opacity: far > 4 ? 0 : 1,
                pointerEvents: far > 3 ? "none" : undefined,
                cursor: on ? "default" : "pointer",
              }}
            >
              {s.video ? (
                <video
                  ref={(el) => {
                    videos.current[i] = el;
                  }}
                  src={far <= 1 ? asset(s.video) : undefined}
                  poster={asset(s.poster)}
                  muted
                  playsInline
                  preload={on ? "auto" : "none"}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <Image
                  src={s.image!}
                  alt=""
                  fill
                  sizes="(min-width:640px) 300px, 60vw"
                  className={`object-cover ${on && visible && !still ? "reel-zoom" : ""}`}
                />
              )}
              {/* Side cards are dimmed, more the further out they are */}
              <span
                className="absolute inset-0 bg-black transition-opacity duration-700"
                style={{ opacity: on ? 0 : Math.min(0.78, 0.38 + far * 0.13) }}
                aria-hidden="true"
              />
              {on && (
                <>
                  {/* Story dashes: one per slide, the current one fills */}
                  <span className="absolute inset-x-3 top-3 flex gap-1" aria-hidden="true">
                    {slides.map((_, j) => (
                      <span key={j} className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/30">
                        <span
                          className="block h-full bg-white"
                          style={{ width: j < active ? "100%" : j === active ? `${progress * 100}%` : "0%" }}
                        />
                      </span>
                    ))}
                  </span>
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-4 pb-4 pt-16 text-left">
                    <span className="lux-label block text-[0.58rem] text-stone">Now playing · {s.kind}</span>
                    <span className="mt-1.5 block text-lg font-semibold leading-tight">{s.title}</span>
                  </span>
                </>
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom bar: timecode, arrows, credit */}
      <div className="relative z-20 grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-5 pb-6 sm:px-8 sm:pb-8">
        <p className="font-mono text-xs tabular-nums text-cream/70 sm:text-sm" aria-hidden="true">
          {timecode(elapsed)}
        </p>
        <div className="flex gap-3">
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => go(d)}
              aria-label={d < 0 ? "Previous" : "Next"}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/5 backdrop-blur-sm transition-colors hover:border-brick-light hover:bg-brick"
            >
              <svg width="8" height="14" viewBox="0 0 8 14" fill="none" aria-hidden="true" className={d < 0 ? "" : "rotate-180"}>
                <path d="M7 1 1 7l6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
        </div>
        <p className="hidden text-right text-xs text-cream/60 sm:block sm:text-sm">Built &amp; filmed by the Ramzef crew</p>
      </div>
      <p className="sr-only" aria-live="polite">
        Slide {active + 1} of {n}: {current.title}
      </p>

      {/* Overall progress along the bottom edge */}
      <span className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-white/10" aria-hidden="true">
        <span className="block h-full bg-brick-light transition-[width] duration-200" style={{ width: `${((active + progress) / n) * 100}%` }} />
      </span>
    </section>
  );
}
