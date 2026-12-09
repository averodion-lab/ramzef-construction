import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, OG, pageMeta, servicesLd } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import InView from "@/components/motion/InView";
import { PHOTOS, SERVICES, serviceUrl } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Remodeling Services in Atlanta, GA",
  description:
    "Kitchen remodeling, bathroom renovation, basement finishing, decks, interiors and exteriors by one family-owned crew across the Atlanta metro and Georgia.",
  path: "/services/",
  keywords: ["remodeling services Atlanta", "kitchen and bathroom remodeling", "basement finishing and decks Georgia", "interior and exterior remodeling"],
  image: OG.services,
});

export default function Services() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Services", path: "/services/" }]), ...servicesLd]} />
      <Header overlay />
      <PageHero
        image="/images/kitchens/white-kitchen-navy-island.jpg"
        eyebrow="Our services"
        title="Remodeling services"
        accent="across Georgia."
        text="From one bathroom to a whole floor, one crew handles every detail with precision and care."
      />

      {SERVICES.map((s, i) => {
        const extras = PHOTOS.filter((p) => p.category === s.category && p.src !== s.image.src).slice(0, 2);
        const flip = i % 2 === 1;
        return (
          <section key={s.slug} id={s.slug} className={`scroll-mt-20 ${flip ? "bg-sand" : ""}`}>
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-16">
              <div className={flip ? "lg:order-2" : ""}>
                <InView className="lux-clip relative aspect-[4/5] overflow-hidden">
                  <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="lux-settle object-cover" />
                </InView>
                {extras.length > 0 && (
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    {extras.map((p, j) => (
                      <InView key={p.src} delay={150 + j * 150} className="lux-clip relative aspect-square overflow-hidden">
                        <Image src={p.src} alt={p.alt} fill sizes="25vw" className="object-cover" />
                      </InView>
                    ))}
                  </div>
                )}
              </div>
              <InView className="lux-rise">
                <p className="font-display text-6xl italic text-muted">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-4 font-display text-5xl leading-[1.05] sm:text-6xl">
                  <Link href={serviceUrl(s)} className="hover:text-brick">
                    {s.title}
                  </Link>
                </h2>
                <p className="mt-3 font-display text-2xl italic text-muted">{s.short}</p>
                <p className="mt-6 leading-relaxed text-muted">{s.text}</p>
                <ul className="mt-8 space-y-3 border-t border-line pt-6">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-4 text-sm">
                      <span className="h-px w-6 bg-ink" aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-10 flex flex-wrap gap-6">
                  <Link href={serviceUrl(s)} className="btn btn-dark">
                    {s.title} details
                  </Link>
                  <Link href={`/portfolio/?room=${s.category}`} className="tap lux-label self-center border-b border-ink pb-1">
                    See projects
                  </Link>
                </div>
              </InView>
            </div>
          </section>
        );
      })}

      <CtaBand image="/images/bathrooms/black-vanity-marble.jpg" />
    </>
  );
}
