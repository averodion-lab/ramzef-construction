import Link from "next/link";
import { Mark } from "@/components/Logo";
import { NAV, SERVICES, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-10 pt-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div>
          {/* Stacked logo, as on the original: mark over the wordmark */}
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
            {[{ href: "/", label: "Home" }, ...NAV].map((l) => (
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
                <Link href={`/services/#${s.slug}`} className="inline-block py-1.5 text-sm text-cream/75 transition-colors hover:text-brick-light">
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
                <a href={ph.href} className="font-display text-2xl text-cream transition-colors hover:text-brick-light">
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
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-5 text-xs text-cream/45 sm:px-8">
          <p>
            © {new Date().getFullYear()} {SITE.name} LLC. All rights reserved.
          </p>
          <p>{SITE.areaShort}</p>
        </div>
      </div>
    </footer>
  );
}
