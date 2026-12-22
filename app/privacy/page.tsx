import type { Metadata } from "next";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description: `How ${SITE.name} handles the information you share through this website and the estimate form.`,
  path: "/privacy/",
  keywords: [],
});

const UPDATED = "December 22, 2026";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line pt-8">
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-bark">{children}</div>
    </section>
  );
}

export default function Privacy() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Privacy policy", path: "/privacy/" }])} />
      <Header />
      <article className="mx-auto max-w-3xl px-5 pb-24 pt-14 sm:px-8 sm:pt-20">
        <p className="lux-label text-muted">Legal</p>
        <h1 className="mt-5 font-display text-5xl sm:text-6xl">Privacy policy</h1>
        <p className="mt-4 text-sm text-muted">Last updated {UPDATED}</p>
        <p className="mt-8 text-lg leading-relaxed text-bark">
          {SITE.name} LLC (&ldquo;we&rdquo;) respects your privacy. This page explains what information this website collects, why, and what we
          do with it. In short: we only use your details to answer your request, and we never sell them.
        </p>

        <div className="mt-12 space-y-10">
          <Section title="Information you give us">
            <p>
              When you send the estimate form, we receive the details you enter: your name, phone number, and, if you choose to give them, your
              email address, city, the type of project and your message. If you call or email us, we receive what you share there.
            </p>
          </Section>

          <Section title="How we use it">
            <p>We use this information only to contact you about your project: to answer questions, schedule a visit and prepare your estimate.</p>
            <p>We do not sell, rent or trade your information, and we do not send marketing emails unless you ask us to.</p>
          </Section>

          <Section title="Services that help run this website">
            <p>
              <strong>FormSubmit</strong> (formsubmit.co) delivers the estimate form to our email inbox. Your form details pass through their
              service on the way to us.
            </p>
            <p>
              <strong>OpenStreetMap</strong> provides the map tiles on our home page. When the map loads, your browser requests the images from
              their servers, which can see your IP address, as with any website.
            </p>
            <p>
              <strong>GitHub Pages</strong> hosts this website. Like most web hosts, it may keep standard server logs (such as IP addresses) for
              security and reliability.
            </p>
          </Section>

          <Section title="Cookies and tracking">
            <p>
              This website does not use advertising cookies. When you first visit, we ask whether you accept analytics cookies. Only if you press
              Accept may we use an analytics service (such as Google Analytics) to count visits and see which pages are useful. It gets
              information like the pages you view and your approximate location, not your name. If you press Decline, no analytics cookies are
              set.
            </p>
            <p>
              Your choice is saved in your browser. You can change it any time with &ldquo;Cookie settings&rdquo; at the bottom of every page.
            </p>
          </Section>

          <Section title="How long we keep it">
            <p>
              We keep your messages in our email for as long as needed to handle your project and our records. You can ask us to delete them at
              any time.
            </p>
          </Section>

          <Section title="Your choices">
            <p>
              You can ask us what information we have about you, ask us to correct it, or ask us to delete it. Just call or email us using the
              details below.
            </p>
          </Section>

          <Section title="Contact us">
            <p>
              {SITE.name} LLC
              <br />
              Phone:{" "}
              {SITE.phones.map((ph, i) => (
                <span key={ph.href}>
                  {i > 0 && " or "}
                  <a href={ph.href} className="underline">
                    {ph.label}
                  </a>
                </span>
              ))}
              <br />
              Email:{" "}
              <a href={`mailto:${SITE.email}`} className="underline">
                {SITE.email}
              </a>
            </p>
          </Section>
        </div>
      </article>
    </>
  );
}
