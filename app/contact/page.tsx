import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Social from "@/components/Social";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, OG, pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import InView from "@/components/motion/InView";
import { REVIEWS, SITE } from "@/lib/site";

const NEXT = [
  "We call you back to hear about your project.",
  "We visit your home, look at the space and listen to what you want.",
  "You get a free, honest estimate before any work starts. No pressure.",
];
const quote = REVIEWS.find((r) => r.name === "Lara M.");

export const metadata: Metadata = pageMeta({
  title: "Contact Us for a Free Estimate",
  description: `Request a free remodeling estimate in Atlanta and across Georgia. Call ${SITE.phones[0].label} or send us your project details.`,
  path: "/contact/",
  keywords: ["free remodeling estimate Atlanta", "remodeling contractor contact", "home renovation quote Georgia"],
  image: OG.contact,
});

export default function Contact() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Contact", path: "/contact/" }])} />
      <Header overlay />
      <PageHero
        compact
        image="/images/kitchens/black-shaker-kitchen.jpg"
        title="Let's talk about"
        accent="your project."
        text="Have a project in mind or just a question? Tell us about it below."
      />

      {/* The form comes first, right under the page heading (owner's request 2026-12-22). */}
      <section className="mx-auto max-w-4xl px-5 pt-10 sm:px-8 sm:pt-16">
        <InView className="lux-rise">
          <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl">
            A free estimate, no pressure.
          </h2>
          <div className="mt-6 bg-sand p-6 sm:mt-8 sm:p-10">
            <p className="text-sm text-muted">Fields marked * are required.</p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </InView>
      </section>

      <section className="mx-auto grid max-w-4xl gap-12 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-2 md:gap-16">
        <InView className="lux-rise">
          <h2 className="lux-label text-muted">Reach us</h2>
          <dl className="mt-6 space-y-8">
            <div className="border-t border-line pt-6">
              <dt className="lux-label text-muted">Phone</dt>
              {SITE.phones.map((ph) => (
                <dd key={ph.href}>
                  <a href={ph.href} className="text-[1.75rem] font-medium tracking-wide tabular-nums transition-colors hover:text-brick">
                    {ph.label}
                  </a>
                </dd>
              ))}
            </div>
            <div className="border-t border-line pt-6">
              <dt className="lux-label text-muted">Email</dt>
              <dd className="mt-2">
                <a href={`mailto:${SITE.email}`} className="break-all text-lg transition-colors hover:text-brick">
                  {SITE.email}
                </a>
              </dd>
            </div>
            <div className="border-t border-line pt-6">
              <dt className="lux-label text-muted">Service area</dt>
              <dd className="mt-2 text-lg">{SITE.area}</dd>
            </div>
            <div className="border-t border-line pt-6">
              <dt className="lux-label text-muted">Follow our work</dt>
              <dd className="mt-4">
                <Social tone="light" />
              </dd>
            </div>
          </dl>
        </InView>

        <InView className="lux-rise" delay={150}>
          {/* What happens after they reach out: takes the fear out of the first call. No time promises until the owner confirms them. */}
          <div>
            <h2 className="lux-label text-muted">What happens next</h2>
            <ol className="mt-6 space-y-5 border-t border-line pt-6">
              {NEXT.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-semibold text-cream lining-nums">
                    {i + 1}
                  </span>
                  <span className="pt-1 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {quote && (
            <figure className="mt-12 rounded-2xl bg-sand p-6">
              <blockquote className="font-display text-xl leading-snug">&ldquo;{quote.quote}&rdquo;</blockquote>
              <figcaption className="mt-4 text-sm text-muted">
                <span className="font-semibold text-ink">{quote.name}</span> · Google review
              </figcaption>
            </figure>
          )}
        </InView>
      </section>
    </>
  );
}
