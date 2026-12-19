import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AutoClip from "@/components/AutoClip";
import BeforeAfterTabs from "@/components/BeforeAfterTabs";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import InView from "@/components/motion/InView";
import { PAIRS } from "@/lib/before-after";
import { POSTS, postUrl } from "@/lib/blog";
import { abs, breadcrumbLd, BUSINESS_ID, faqLd, pageMeta } from "@/lib/seo";
import { CATEGORY_LABEL, PHOTOS, REVIEWS, SERVICES, serviceUrl, SITE, VIDEOS, videoUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) return {};
  return pageMeta({ title: s.seoTitle, description: s.seoDescription, path: serviceUrl(s), image: `/og/service-${s.slug}.jpg`, keywords: s.keywords });
}

const STEPS = [
  ["Free estimate", "We visit, measure and listen to what you want."],
  ["Design & materials", "Layout, finishes and timeline agreed up front."],
  ["Build", "Our crew on site, cleaning up as we go."],
  ["Final walkthrough", "We check every detail with you."],
];

function Stars() {
  return (
    <span className="flex gap-0.5 text-[#f4b400]" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
        </svg>
      ))}
    </span>
  );
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();

  const photos = PHOTOS.filter((p) => p.category === s.category);
  const videos = VIDEOS.filter((v) => s.videos.includes(v.src));
  const pairs = PAIRS.filter((p) => p.category === s.category);
  const reviews = s.reviews.map((n) => REVIEWS.find((r) => r.name === n)).filter((r) => r !== undefined);
  const others = SERVICES.filter((x) => x.slug !== s.slug);
  const url = serviceUrl(s);
  const posts = POSTS.filter((p) => p.service.href === url);

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": abs(`${url}#service`),
    name: s.title,
    serviceType: s.title,
    description: s.intro.join(" "),
    url: abs(url),
    image: photos.slice(0, 4).map((p) => abs(p.src)),
    provider: { "@id": BUSINESS_ID },
    areaServed: [
      { "@type": "City", name: "Atlanta" },
      { "@type": "State", name: "Georgia" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: s.title,
      itemListElement: s.includes.map((i) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: i.title, description: i.text } })),
    },
  };

  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Services", path: "/services/" },
            { name: s.title, path: url },
          ]),
          serviceLd,
          faqLd(s.faq),
        ]}
      />
      <Header overlay />
      <PageHero image={s.image.src} eyebrow={`Services · ${s.title}`} title={s.heading[0]} accent={s.heading[1]} text={s.short} />

      {/* Breadcrumb trail */}
      <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-5 pt-6 text-sm text-muted sm:px-8">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-brick">
              Home
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li>
            <Link href="/services/" className="hover:text-brick">
              Services
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li aria-current="page" className="text-ink">
            {s.title}
          </li>
        </ol>
      </nav>

      {/* Introduction and quick contact */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <InView className="lux-rise">
          <p className="lux-label text-muted">{s.title}</p>
          <h2 className="mt-5 font-display text-4xl leading-[1.08] sm:text-5xl">
            {s.title}, <em>done right.</em>
          </h2>
          <div className="mt-7 space-y-5 text-lg leading-relaxed text-bark">
            {s.intro.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </InView>
        <InView className="lux-rise self-start rounded-3xl bg-ink p-7 text-cream sm:p-9 lg:sticky lg:top-28" delay={150}>
          <p className="lux-label text-stone">Free estimate</p>
          <p className="mt-4 font-display text-3xl leading-tight">Ready to start your project?</p>
          <p className="mt-3 text-sm leading-relaxed text-cream/70">We&apos;ll visit, listen and give you an honest price. No pressure.</p>
          <div className="mt-6 flex flex-col gap-2">
            {SITE.phones.map((ph) => (
              <a key={ph.href} href={ph.href} className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-center text-sm transition-colors hover:border-white/40">
                Call {ph.label}
              </a>
            ))}
            <Link href="/contact/" className="btn btn-red lux-shine mt-1">
              Request an estimate
            </Link>
          </div>
        </InView>
      </section>

      {/* What's included */}
      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <InView className="lux-rise">
            <p className="lux-label text-muted">What&apos;s included</p>
            <h2 className="mt-5 font-display text-4xl sm:text-5xl">
              Every part of the job, <em>handled.</em>
            </h2>
          </InView>
          <ul className="mt-8 grid gap-x-8 gap-y-4 sm:mt-10 sm:grid-cols-2 sm:gap-y-7 lg:grid-cols-3">
            {s.includes.map((i, n) => (
              <InView as="li" key={i.title} delay={(n % 3) * 100} className="lux-rise border-t border-line pt-4 sm:pt-5">
                <h3 className="text-base font-semibold sm:text-lg">
                  <span className="mr-2 text-sm font-normal text-muted">0{n + 1}</span>
                  {i.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{i.text}</p>
              </InView>
            ))}
          </ul>
        </div>
      </section>

      {/* Project photos */}
      {photos.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <InView className="lux-rise flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="lux-label text-muted">Our work</p>
              <h2 className="mt-5 font-display text-4xl sm:text-5xl">
                Real {CATEGORY_LABEL[s.category].toLowerCase()}, <em>real homes.</em>
              </h2>
            </div>
            <Link href={`/portfolio/?room=${s.category}`} className="tap lux-label border-b border-ink pb-1">
              See all in the portfolio
            </Link>
          </InView>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {photos.slice(0, 6).map((p, n) => (
              <InView key={p.src} delay={(n % 3) * 100} className={`lux-clip relative overflow-hidden rounded-2xl ${n === 0 ? "col-span-2 aspect-[4/3] lg:col-span-1 lg:aspect-[4/5]" : "aspect-[4/5]"}`}>
                <Image src={p.src} alt={p.alt} fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover" />
              </InView>
            ))}
          </div>
        </section>
      )}

      {/* Videos */}
      {videos.length > 0 && (
        <section className="bg-ink text-cream">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
            <InView className="lux-rise">
              <p className="lux-label text-stone">Videos</p>
              <h2 className="mt-5 font-display text-4xl sm:text-5xl">
                Walk through <em className="text-stone">the work.</em>
              </h2>
            </InView>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {videos.map((v, n) => (
                <InView key={v.src} delay={n * 120} className="lux-rise">
                  <div className="relative aspect-[9/14] overflow-hidden rounded-2xl bg-coal">
                    <AutoClip src={v.src} poster={v.poster} label={v.title} />
                  </div>
                  <h3 className="mt-3 font-semibold">
                    <Link href={videoUrl(v)} className="hover:text-brick-light">
                      {v.title} <span aria-hidden="true">→</span>
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-cream/65">{v.text}</p>
                </InView>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Before and after */}
      {pairs.length > 0 && (
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <InView className="lux-rise">
            <p className="lux-label text-muted">Before &amp; after</p>
            <h2 className="mt-5 font-display text-4xl leading-[1.05] sm:text-5xl">
              Drag to <em>compare.</em>
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted">Real projects, photographed before we started and after we finished.</p>
          </InView>
          <InView className="lux-rise">
            <BeforeAfterTabs pairs={pairs} />
          </InView>
        </section>
      )}

      {/* How it works */}
      <section className="border-y border-line bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
          <p className="lux-label text-muted">How it works</p>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(([t, d], n) => (
              <InView as="li" key={t} delay={n * 100} className="lux-rise">
                <p className="font-display text-4xl italic text-muted">0{n + 1}</p>
                <h3 className="mt-2 font-semibold">{t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{d}</p>
              </InView>
            ))}
          </ol>
        </div>
      </section>

      {/* Reviews */}
      {reviews.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <InView className="lux-rise">
            <p className="lux-label text-muted">Google reviews</p>
            <h2 className="mt-5 font-display text-4xl sm:text-5xl">
              What our <em>clients say.</em>
            </h2>
          </InView>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {reviews.map((r, n) => (
              <InView key={r.name} delay={n * 120} className="lux-rise">
                <figure className="flex h-full flex-col rounded-3xl border-t-2 border-line bg-sand p-7">
                  <Stars />
                  <blockquote className="mt-4 flex-1 font-display text-xl leading-snug">&ldquo;{r.quote}&rdquo;</blockquote>
                  <figcaption className="mt-5 text-sm font-semibold">
                    {r.name}
                    {r.tag && <span className="ml-2 font-normal text-muted">· {r.tag}</span>}
                  </figcaption>
                </figure>
              </InView>
            ))}
          </div>
        </section>
      )}

      <div className="border-t border-line">
        <Faq items={s.faq} first="Your questions," second="answered." />
      </div>

      {/* Other services (internal links) */}
      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
          <p className="lux-label text-muted">More services</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={serviceUrl(o)} className="inline-block rounded-full bg-cream px-5 py-2.5 text-sm font-medium transition-colors hover:bg-ink hover:text-cream">
                  {o.title}
                </Link>
              </li>
            ))}
          </ul>
          {posts.length > 0 && (
            <>
              <p className="lux-label mt-10 text-muted">From our blog</p>
              <ul className="mt-4 space-y-2">
                {posts.map((p) => (
                  <li key={p.slug}>
                    <Link href={postUrl(p)} className="font-display text-2xl underline decoration-line underline-offset-4 transition-colors hover:text-brick">
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>

      <CtaBand image={s.image.src} />
    </>
  );
}
