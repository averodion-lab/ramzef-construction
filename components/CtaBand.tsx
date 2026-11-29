import Image from "next/image";
import Link from "next/link";
import InView from "./motion/InView";
import { SITE } from "@/lib/site";

/** Closing call to action on every page: free estimate, or call. */
export default function CtaBand({ image = "/images/kitchens/cherry-kitchen-island.jpg" }: { image?: string }) {
  return (
    <section className="relative overflow-hidden bg-ink text-cream">
      <Image src={image} alt="" fill sizes="100vw" className="object-cover opacity-35" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
      <InView className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <p className="lux-label lux-rise text-stone">Start your project</p>
        <h2 className="lux-rise mt-5 max-w-3xl font-display text-5xl leading-[1.05] sm:text-7xl">
          Let&apos;s build something <em className="text-brick-light">you&apos;ll love.</em>
        </h2>
        <p className="lux-rise mt-6 max-w-xl leading-relaxed text-cream/80">
          Tell us about your kitchen, bathroom, basement or deck. We&apos;ll visit, listen, and give you a free, honest estimate.
        </p>
        <div className="lux-rise mt-10 flex flex-wrap items-center gap-5">
          <Link href="/contact/" className="btn btn-red lux-shine">
            Get a free estimate
          </Link>
          {SITE.phones.map((ph) => (
            <a key={ph.href} href={ph.href} className="btn btn-ghost">
              Call {ph.label}
            </a>
          ))}
        </div>
      </InView>
    </section>
  );
}
