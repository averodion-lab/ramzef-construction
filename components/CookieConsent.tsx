"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { trackContactClicks } from "@/lib/analytics";

/* Cookie choice. Nothing that tracks visitors loads until they press Accept.
   The choice is kept in this browser (localStorage) and can be changed with
   "Cookie settings" in the footer (CookieSettingsButton).

   Analytics: set the repo variable GA_MEASUREMENT_ID (a Google Analytics 4
   "G-..." ID). It is built in as NEXT_PUBLIC_GA_ID and only loads after
   Accept. Without it, Accept stores the choice and nothing else loads. */

const KEY = "ramzef-cookie-choice";
const OPEN_EVENT = "ramzef:cookie-settings";
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

type Choice = "accepted" | "declined";

function read(): Choice | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "accepted" || v === "declined" ? v : null;
  } catch {
    return null;
  }
}

function loadAnalytics() {
  if (!GA_ID || document.getElementById("ga-script")) return;
  const w = window as unknown as { dataLayer: unknown[]; gtag: (...a: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // gtag needs the arguments object itself, not an array copy.
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", GA_ID, { anonymize_ip: true });
  const s = document.createElement("script");
  s.id = "ga-script";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}

export default function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const choice = read();
    if (choice === "accepted") loadAnalytics();
    // Shown a moment after load, so it doesn't compete with the hero.
    const t = choice ? 0 : window.setTimeout(() => setOpen(true), 600);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    const stopTracking = trackContactClicks(); // no-op until analytics is accepted
    return () => {
      stopTracking();
      window.clearTimeout(t);
      window.removeEventListener(OPEN_EVENT, reopen);
    };
  }, []);

  const choose = (c: Choice) => {
    try {
      localStorage.setItem(KEY, c);
    } catch {
      /* private mode: the banner just shows again next visit */
    }
    setOpen(false);
    if (c === "accepted") loadAnalytics();
    // Declining after accepting: reload so analytics is gone from this page.
    else if (document.getElementById("ga-script")) window.location.reload();
  };

  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie choice"
      className="cookie-pop fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl rounded-2xl border border-white/10 bg-ink/95 p-5 text-cream shadow-2xl backdrop-blur sm:bottom-6 sm:p-6"
    >
      <p className="font-display text-2xl leading-tight">
        We use <em>cookies</em>
      </p>
      <p className="mt-2 text-sm leading-relaxed text-cream/75">
        With your OK, we use analytics cookies to see how visitors use this site, so we can make it better. No advertising cookies. Read our{" "}
        <Link href="/privacy/" className="underline underline-offset-2 hover:text-cream">
          privacy policy
        </Link>
        .
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" onClick={() => choose("accepted")} className="btn btn-red">
          Accept
        </button>
        <button
          type="button"
          onClick={() => choose("declined")}
          className="btn border border-white/25 text-cream hover:border-white/60"
        >
          Decline
        </button>
      </div>
    </div>
  );
}

/** Footer link that opens the cookie choice again. */
export function CookieSettingsButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))} className={className}>
      Cookie settings
    </button>
  );
}
