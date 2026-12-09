import type { Metadata } from "next";
import Image from "next/image";
import CtaBand from "@/components/CtaBand";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, OG, pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import InView from "@/components/motion/InView";
import LitStatement from "@/components/motion/LitStatement";

export const metadata: Metadata = pageMeta({
  title: "About Our Family Business",
  description:
    "Ramzef Construction is a family-owned remodeling company in Georgia, built on hard work, integrity and love for family. Meet the family behind the work.",
  path: "/about/",
  keywords: ["family-owned contractor Georgia", "local remodeling company Atlanta", "about Ramzef Construction"],
  image: OG.about,
});

export default function About() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "About", path: "/about/" }])} />
      <Header overlay />
      <PageHero
        image="/images/interiors/vaulted-beam-dining.jpg"
        eyebrow="About us"
        title="Built by family,"
        accent="for families."
        text="Integrity, resilience and love for family, in every home we touch."
      />

      {/* The story, told by the founder */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="grid grid-cols-2 gap-4 self-start lg:sticky lg:top-28">
          <InView className="lux-clip relative col-span-2 aspect-[4/3] overflow-hidden">
            <Image src="/images/story/family-early-days.jpg" alt="The founder with family in the early days" fill sizes="(min-width:1024px) 45vw, 100vw" className="lux-settle object-cover" />
          </InView>
          <InView delay={150} className="lux-clip relative aspect-[3/4] overflow-hidden">
            <Image src="/images/story/first-home-kitchen.jpg" alt="The founder as a young man" fill sizes="(min-width:1024px) 22vw, 50vw" className="object-cover" />
          </InView>
          <InView delay={300} className="lux-clip relative aspect-[3/4] overflow-hidden">
            <Image src="/images/story/young-crew.jpg" alt="The founder with friends in his early years" fill sizes="(min-width:1024px) 22vw, 50vw" className="object-cover" />
          </InView>
        </div>

        <div>
          <InView className="lux-rise">
            <p className="lux-label text-muted">Our story</p>
            <h2 className="mt-5 font-display text-5xl leading-[1.05] sm:text-6xl">
              Where it <em>all began.</em>
            </h2>
          </InView>
          <div className="mt-10 space-y-6 text-lg leading-relaxed text-bark">
            <InView className="lux-rise">
              <p>
                <span className="float-left mr-3 mt-1 font-display text-7xl leading-[0.8] text-muted">W</span>hen I first came to the
                United States, I didn&apos;t know what to do or where to start. Like many Mexican immigrants, my opportunities were limited, and
                the only work available was the hardest kind of labor. It wasn&apos;t easy: every day brought struggles and uncertainty.
                Through all the struggles and sacrifices, I had only one thing in the back of my mind: my family.
              </p>
            </InView>
            <InView className="lux-rise">
              <p>
                My wife and my children were, and still are, the reason I never gave up. All I knew was that I had to lead my family. I had to
                keep them safe, provide for them, and show them that sacrifice and hard work can build a better future.
              </p>
            </InView>
            <InView className="lux-rise">
              <p>
                Out of that determination, Ramzef Construction was born. What started as survival has grown into a company built on integrity,
                resilience, and love for family. Today, my children continue this journey with me, carrying forward the legacy of
                perseverance and turning our sacrifices into opportunities for the next generation.
              </p>
            </InView>
          </div>
          <InView className="lux-rise mt-12 border-l-2 border-line pl-6">
            <p className="font-display text-3xl italic leading-snug">&ldquo;Building homes, creating dreams.&rdquo;</p>
            <p className="lux-label mt-4 text-muted">Our mission</p>
          </InView>
        </div>
      </section>

      <section className="bg-sand">
        <div className="mx-auto max-w-5xl px-5 py-16 text-center sm:py-24">
          <p className="lux-label text-muted">Our vision</p>
          <div className="mt-8">
            <LitStatement text="We specialize in creating stunning spaces tailored to your needs, with unmatched craftsmanship and attention to detail." accentWords={4} />
          </div>
        </div>
      </section>

      <CtaBand image="/images/kitchens/walnut-waterfall-island.jpg" />
    </>
  );
}
