"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import InView from "./motion/InView";
import TwoTone from "./motion/TwoTone";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** A muted clip that plays only while on screen. */
function Clip({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.controls = true;
      return;
    }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? el.play().catch(() => {}) : el.pause()), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={BASE + src}
      poster={BASE + poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

function Tag({ children }: { children: string }) {
  return <span className="rounded-full border border-white/12 bg-white/5 px-3.5 py-1.5 text-xs text-cream/80">{children}</span>;
}

/** "Featured project": the late-1800s house restoration, shown as a case
 *  study (after kovsk.com's project cards): during and after photos, a video
 *  of the restored bathroom, and what the work involved. */
export default function FeaturedProject() {
  return (
    <section className="dot-grid relative overflow-hidden bg-ink text-cream">
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-brick/25 blur-[120px]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <InView className="lux-rise lg:sticky lg:top-28 lg:self-start">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm">
            <span className="h-2 w-2 rounded-full bg-brick-light" /> Featured project
          </p>
          <TwoTone first="A late-1800s home," second="brought back." dark className="mt-7 text-5xl sm:text-6xl" />
          <p className="mt-6 max-w-md leading-relaxed text-cream/70">
            Our biggest challenge yet: restoring a house built in the late 1800s. We opened up old walls down to the original boards,
            then rebuilt with custom built-ins and bathrooms finished the way the house deserves: subway tile, marble, wainscoting and
            classic black-and-white floors.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {["Historic restoration", "Custom built-ins", "Bathrooms", "Tile & marble", "Trim & wainscoting"].map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Link href="/portfolio/?room=restoration" className="btn btn-red lux-shine">
              See the project
            </Link>
            <Link href="/contact/" className="tap lux-label border-b border-cream/60 pb-1">
              Restoring an older home?
            </Link>
          </div>
        </InView>

        {/* Photo and video collage */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <InView className="lux-clip relative aspect-[3/4] overflow-hidden rounded-3xl">
            <Image src="/images/restoration/during-old-wall-opened.jpg" alt="During: an old wall opened up to the original board siding" fill sizes="(min-width:1024px) 28vw, 50vw" className="lux-settle object-cover" />
            <span className="lux-label absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1.5 text-[0.6rem] backdrop-blur">During</span>
          </InView>
          <InView delay={150} className="lux-clip relative aspect-[3/4] overflow-hidden rounded-3xl">
            <Image src="/images/restoration/after-built-in-cabinets.jpg" alt="After: white built-in cabinets, a yellow wall with plates and hardwood floors" fill sizes="(min-width:1024px) 28vw, 50vw" className="lux-settle object-cover" />
            <span className="lux-label absolute left-3 top-3 rounded-full bg-brick px-3 py-1.5 text-[0.6rem] text-white">After</span>
          </InView>
          <InView delay={100} className="lux-clip relative aspect-[9/16] overflow-hidden rounded-3xl bg-coal">
            <Clip src="/videos/restoration-bath-shower.mp4" poster="/videos/restoration-bath-shower.jpg" label="Video of the restored bathroom" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-12 text-sm font-semibold">
              <span className="lux-label block text-[0.58rem] font-normal text-stone">Video</span>
              The restored bathroom
            </span>
          </InView>
          {/* Two bathroom photos stacked to the video's height */}
          <div className="flex flex-col gap-3 sm:gap-4">
            <InView delay={200} className="lux-clip relative flex-1 overflow-hidden rounded-3xl">
              <Image src="/images/restoration/bath-marble-vanity-window.jpg" alt="Marble vanity under a tall window" fill sizes="(min-width:1024px) 28vw, 50vw" className="object-cover" />
            </InView>
            <InView delay={300} className="lux-clip relative flex-1 overflow-hidden rounded-3xl">
              <Image src="/images/restoration/bath-shower-wainscoting.jpg" alt="Glass shower and wainscoting with framed prints" fill sizes="(min-width:1024px) 28vw, 50vw" className="object-cover" />
            </InView>
          </div>
        </div>
      </div>
    </section>
  );
}
