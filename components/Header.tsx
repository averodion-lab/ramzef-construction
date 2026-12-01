"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import LogoArt from "@/components/Logo";
import { NAV, SITE } from "@/lib/site";

function Logo({ onClick, tabIndex }: { onClick?: () => void; tabIndex?: number }) {
  return (
    <Link href="/" onClick={onClick} tabIndex={tabIndex}>
      <LogoArt />
    </Link>
  );
}

/** Fixed at the top. With `overlay` it starts clear over a hero photo and turns
 *  solid once the page scrolls. Phones get a full-screen menu. */
export default function Header({ overlay = false }: { overlay?: boolean }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menu) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = before;
      window.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  const clear = overlay && !scrolled;
  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,color,box-shadow] duration-500 ${
          clear ? "text-cream" : "bg-ink/92 text-cream shadow-[0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md"
        }`}
      >
        {/* Announcement bar (after kovsk.com); folds away once the page scrolls */}
        <div
          className={`overflow-hidden bg-black text-cream transition-[max-height,opacity] duration-500 ${
            scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100"
          }`}
        >
          <p className="flex items-center justify-center gap-3 px-4 py-2.5 text-xs sm:text-sm">
            <span className="hidden h-6 w-6 items-center justify-center rounded-full bg-white/10 text-stone sm:flex" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 11 12 4l9 7M5 10v10h14V10" />
              </svg>
            </span>
            <span className="text-cream/85">Free estimates across Georgia.</span>
            <span className="h-3.5 w-px bg-white/20" aria-hidden="true" />
            <Link href="/contact/" className="font-semibold text-cream underline decoration-white/30 underline-offset-4 hover:decoration-white">
              Book yours today →
            </Link>
          </p>
        </div>
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 transition-[padding] duration-500 sm:px-8 ${
            scrolled ? "py-3" : "py-5 sm:py-6"
          }`}
        >
          <Logo />
          <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href || pathname + "/" === item.href ? "page" : undefined}
                className="nav-link lux-label"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href={SITE.phones[0].href} className="lux-label hidden pr-3 xl:inline">
              {SITE.phones[0].label}
            </a>
            <Link href="/contact/" className="btn btn-red lux-shine hidden !px-5 !py-3 sm:inline-flex">
              Free estimate
            </Link>
            <button
              type="button"
              onClick={() => setMenu(true)}
              aria-label="Menu"
              aria-expanded={menu}
              aria-controls="site-menu"
              className="flex h-11 w-11 items-center justify-center border border-current lg:hidden"
            >
              <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden="true">
                <path d="M0 1h18M0 6h18M0 11h18" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!menu}
        className={`fixed inset-0 z-50 flex flex-col bg-ink text-cream transition-[opacity,visibility] duration-500 lg:hidden ${
          menu ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5 sm:px-8">
          <Logo onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1} />
          <button
            type="button"
            onClick={() => setMenu(false)}
            aria-label="Close menu"
            tabIndex={menu ? 0 : -1}
            className="flex h-11 w-11 items-center justify-center border border-cream/60"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>
        </div>
        <nav className="flex flex-1 flex-col justify-center gap-1 px-5 sm:px-8" aria-label="Mobile">
          {[{ href: "/", label: "Home" }, ...NAV].map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenu(false)}
              tabIndex={menu ? 0 : -1}
              className="flex items-baseline gap-4 py-2 font-display text-5xl transition-[opacity,transform] duration-700 ease-out"
              style={{
                opacity: menu ? 1 : 0,
                transform: menu ? "none" : "translateY(18px)",
                transitionDelay: menu ? `${120 + i * 60}ms` : "0ms",
              }}
            >
              <span className="w-7 font-sans text-xs text-stone">0{i + 1}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-cream/10 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6 sm:px-8">
          <Link href="/contact/" onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1} className="btn btn-red w-full">
            Get a free estimate
          </Link>
          <div className="mt-5 flex justify-center gap-6">
            {SITE.phones.map((ph) => (
              <a key={ph.href} href={ph.href} tabIndex={menu ? 0 : -1} className="lux-label py-2 text-stone">
                {ph.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      {!overlay && <div className="h-[7.75rem]" />}
    </>
  );
}
