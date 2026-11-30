import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, OG, pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import InView from "@/components/motion/InView";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Contact Us for a Free Estimate",
  description: `Request a free remodeling estimate in Atlanta and across Georgia. Call ${SITE.phones[0].label} or ${SITE.phones[1].label}, or send us your project.`,
  path: "/contact/",
  image: OG.contact,
});

export default function Contact() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Contact", path: "/contact/" }])} />
      <Header overlay />
      <PageHero
        image="/images/kitchens/black-shaker-kitchen.jpg"
        eyebrow="Contact us"
        title="Let's talk about"
        accent="your project."
        text="Have a project in mind or just a question? Our team is here to listen, guide, and help bring your ideas to life."
      />

      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <InView className="lux-rise">
          <p className="lux-label text-brick">Reach us</p>
          <h2 className="mt-5 font-display text-5xl leading-[1.05]">
            A free estimate, <em>no pressure.</em>
          </h2>
          <dl className="mt-10 space-y-8">
            <div className="border-t border-line pt-6">
              <dt className="lux-label text-muted">Phone</dt>
              {SITE.phones.map((ph) => (
                <dd key={ph.href}>
                  <a href={ph.href} className="font-display text-4xl transition-colors hover:text-brick">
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
          </dl>
        </InView>

        <InView className="lux-rise bg-sand p-6 sm:p-10" delay={150}>
          <h2 className="font-display text-3xl">Request your free estimate</h2>
          <p className="mt-2 text-sm text-muted">Fields marked * are required.</p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </InView>
      </section>
    </>
  );
}
