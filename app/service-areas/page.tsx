import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import ServiceArea from "@/components/ServiceArea";
import InView from "@/components/motion/InView";
import { breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";
import { SERVICES, serviceUrl, SITE, TOWNS } from "@/lib/site";

/* Where the crew works: Canton as home base, the towns from the Google
   Business Profile service area, and the wider region. One page for all
   towns; separate town pages only once there are real projects to show
   for each town. */

export const metadata: Metadata = pageMeta({
  title: "Remodeling Near Canton, GA",
  description:
    "Family-owned remodeler based in Canton, GA. Kitchens, baths, basements and decks in Woodstock, Alpharetta, Roswell, Cumming, Marietta and Kennesaw.",
  path: "/service-areas/",
  image: "/og/service-areas.jpg",
  keywords: [
    "remodeling contractor Canton GA",
    "remodeler near me Canton",
    "kitchen remodeling Woodstock GA",
    "bathroom remodeling Alpharetta",
    "deck builder Cherokee County",
    "remodeling Roswell Marietta Kennesaw Cumming",
  ],
});

const FAQ_AREA = [
  {
    q: "Do you work in my town?",
    a: `We're based in Canton and work across Cherokee, Cobb, Fulton and Forsyth counties, including ${TOWNS.slice(1, -1)
      .map((t) => t.name)
      .join(", ")}, plus Blue Ridge in the North Georgia mountains. We also take projects in South Georgia and at Alabama lake homes. Not on the list? Call and ask.`,
  },
  {
    q: "Do you give free estimates in my area?",
    a: "Yes. We visit your home, listen to what you want, and give you a free, honest estimate before any work starts, wherever you are in our service area.",
  },
  {
    q: "Do you work on lake and mountain homes?",
    a: "Yes. We take projects at North Georgia mountain homes around Blue Ridge and at lake homes in Alabama, as well as across the Atlanta metro.",
  },
  {
    q: "How do I get started?",
    a: `Call ${SITE.phones[0].label} or send the form on our contact page. Tell us your town and your project, and we'll set up a visit.`,
  },
];

export default function ServiceAreas() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Service areas", path: "/service-areas/" }]), faqLd(FAQ_AREA)]} />
      <Header overlay />
      <PageHero
        image="/images/outdoor/deck-stairs-step-lights.jpg"
        eyebrow="Service areas"
        title="Remodeling near"
        accent="Canton, Georgia."
        text="A family-owned remodeler based in Canton, working across Cherokee, Cobb, Fulton and Forsyth counties."
      />

      {/* Home base and the towns */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <InView className="lux-rise">
          <p className="lux-label text-muted">Where we work</p>
          <h2 className="mt-5 font-display text-5xl leading-[1.05] sm:text-6xl">
            Based in Canton. <em>Close to you.</em>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-bark">
            Our family crew works out of Canton in Cherokee County, so the towns north of Atlanta are home turf. We also travel for the
            right project: up to the North Georgia mountains, down through South Georgia and over to the Alabama lakes.
          </p>
          <a href={SITE.phones[0].href} className="tap lux-label mt-8 inline-block border-b border-current pb-1">
            Not sure? Call {SITE.phones[0].label}
          </a>
        </InView>

        <ul className="grid grid-cols-2 gap-x-6 border-t border-line sm:grid-cols-3">
          {TOWNS.map((t, i) => (
            <InView as="li" key={t.name} delay={i * 50} className="lux-rise border-b border-line py-5">
              <p className="font-display text-2xl sm:text-3xl">{t.name}</p>
              <p className="mt-1 text-sm text-muted">{t.county}</p>
            </InView>
          ))}
        </ul>
      </section>

      {/* What we build there */}
      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <InView className="lux-rise">
            <p className="lux-label text-muted">What we do</p>
            <h2 className="mt-5 font-display text-5xl leading-[1.05] sm:text-6xl">
              One crew, <em>every room.</em>
            </h2>
          </InView>
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {SERVICES.map((s, i) => (
              <InView as="li" key={s.slug} delay={(i % 4) * 80} className="lux-rise">
                <Link href={serviceUrl(s)} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                    <Image
                      src={s.image.src}
                      alt={s.image.alt}
                      fill
                      sizes="(min-width:1024px) 22vw, 45vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-3 font-semibold transition-colors group-hover:text-brick">{s.title}</p>
                </Link>
              </InView>
            ))}
          </ul>
        </div>
      </section>

      <ServiceArea />
      <Faq items={FAQ_AREA} first="Your area," second="your questions." />
      <CtaBand image="/images/outdoor/screened-porch-deck.jpg" />
    </>
  );
}
