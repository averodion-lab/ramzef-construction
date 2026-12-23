import Link from "next/link";
import { Mark } from "@/components/Logo";
import Social from "@/components/Social";
import { CookieSettingsButton } from "@/components/CookieConsent";
import { NAV, SERVICES, serviceUrl, SITE } from "@/lib/site";

const LINKS = [{ href: "/", label: "Home" }, ...NAV.slice(0, -1), { href: "/service-areas/", label: "Areas" }, ...NAV.slice(-1)];

/** Phones and tablets: compact and centred (logo, tagline, one row of links,
 *  phones, email), like the travel site's footer. Computers (lg): four
 *  columns with the services list. */
export default function Footer() {
  return (
    <footer className="bg-ink text-cream">
      {/* Phones and tablets */}
      <div className="mx-auto flex max-w-xl flex-col items-center px-5 pb-8 pt-10 text-center lg:hidden">
        <div className="flex items-center gap-3">
          <Mark className="h-11 w-auto" title={SITE.name} />
          <span className="text-left leading-none">
            <span className="block font-sans text-xl font-bold tracking-[0.22em] text-stone">RAMZEF</span>
            <span className="mt-1 block text-[0.55rem] font-semibold tracking-[0.4em] text-[#ff5a52]">CONSTRUCTION</span>
          </span>
        </div>
        <p className="mt-4 font-display text-lg italic leading-snug text-cream/70">A family business, building homes across Georgia.</p>
        <nav aria-label="Footer" className="mt-5 flex flex-wrap justify-center gap-x-5">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="lux-label inline-block py-2.5 text-cream/80 hover:text-brick-light">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="mt-5 h-px w-14 bg-white/20" />
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {SITE.phones.map((ph) => (
            <a key={ph.href} href={ph.href} className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm">
              {ph.label}
            </a>
          ))}
        </div>
        <a href={`mailto:${SITE.email}`} className="mt-3 inline-block py-1 text-sm text-cream/75">
          {SITE.email}
        </a>
        <Social className="mt-5 justify-center" />
        <p className="mt-5 text-[0.65rem] uppercase tracking-[0.16em] text-cream/60">{SITE.areaShort}</p>
      </div>

      {/* Computers */}
      <div className="mx-auto hidden max-w-7xl gap-12 px-8 pb-10 pt-16 lg:grid lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div>
          <div className="inline-flex flex-col items-center">
            <Mark className="h-24 w-auto" title={SITE.name} />
            <p className="mt-3 font-sans text-3xl font-bold leading-none tracking-[0.2em] text-stone">RAMZEF</p>
            <p className="mt-2 text-[0.62rem] font-semibold tracking-[0.45em] text-brick-light">CONSTRUCTION</p>
          </div>
          <p className="mt-6 max-w-xs font-display text-xl italic leading-snug text-cream/75">
            A family business, building homes and creating dreams across Georgia.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="lux-label text-stone">Explore</p>
          <ul className="mt-5 space-y-1">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-1.5 text-sm text-cream/75 transition-colors hover:text-brick-light">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="lux-label text-stone">Services</p>
          <ul className="mt-5 space-y-1">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={serviceUrl(s)} className="inline-block py-1.5 text-sm text-cream/75 transition-colors hover:text-brick-light">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="lux-label text-stone">Contact</p>
          <ul className="mt-5 space-y-3 text-sm text-cream/80">
            {SITE.phones.map((ph) => (
              <li key={ph.href}>
                <a href={ph.href} className="text-xl font-medium tracking-wide tabular-nums text-cream transition-colors hover:text-brick-light">
                  {ph.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${SITE.email}`} className="break-all transition-colors hover:text-brick-light">
                {SITE.email}
              </a>
            </li>
            <li className="text-cream/60">{SITE.area}</li>
          </ul>
          <Social className="mt-6" />
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-5 py-4 text-xs text-cream/60 sm:px-8 lg:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name} LLC. All rights reserved.
          </p>
          <span className="flex gap-6">
            <Link href="/privacy/" className="inline-block py-1 hover:text-cream">
              Privacy policy
            </Link>
            <CookieSettingsButton className="inline-block cursor-pointer py-1 hover:text-cream" />
          </span>
        </div>
      </div>
    </footer>
  );
}
