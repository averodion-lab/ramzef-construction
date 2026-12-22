"use client";

import Link from "next/link";
import { useState } from "react";
import { track } from "@/lib/analytics";
import { SERVICES, SITE } from "@/lib/site";

/* The estimate form sends through FormSubmit (https://formsubmit.co), a free
   form-to-email service that needs no server or account: each request is
   emailed to the business inbox. The very first submission makes FormSubmit
   send an activation email to that inbox; requests are delivered once the
   owner clicks the link in it. A hidden "_honey" field catches spam bots. */
// FormSubmit's private ID for ramzefconstruction@gmail.com (from the activation
// email), so the inbox address isn't visible in the page code to spam bots.
const ENDPOINT = "https://formsubmit.co/ajax/4ab77abce661841a6055c069262a8c82";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  return status === "sent" ? (
    <div className="rounded-2xl bg-cream p-8 text-center" role="status">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#2e9d55] text-white">
        <svg width="22" height="22" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="m2.5 7.5 3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <p className="mt-5 font-display text-3xl">Thank you, we got your request.</p>
      <p className="mx-auto mt-3 max-w-sm text-muted">
        We&apos;ll call you back to set up your free estimate. Need us sooner? Call{" "}
        <a href={SITE.phones[0].href} className="font-semibold text-ink underline">
          {SITE.phones[0].label}
        </a>
        .
      </p>
    </div>
  ) : (
    <form
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={async (e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const get = (k: string) => String(f.get(k) ?? "").trim();
        if (get("_honey")) return; // a bot filled the hidden field
        setStatus("sending");
        try {
          const res = await fetch(ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              _subject: `New estimate request: ${get("service") || "Home project"} (${get("name")})`,
              _template: "table",
              _replyto: get("email") || undefined,
              Name: get("name"),
              Phone: get("phone"),
              Email: get("email") || "(not given)",
              City: get("city") || "(not given)",
              Project: get("service") || "(not chosen)",
              Message: get("message"),
            }),
          });
          const data = await res.json().catch(() => ({}));
          const sent = res.ok && String(data.success) !== "false";
          if (sent) track("generate_lead", { form: "estimate", project: get("service") || "not chosen" });
          setStatus(sent ? "sent" : "error");
        } catch {
          setStatus("error");
        }
      }}
    >
      {/* Spam trap: hidden from people, bots fill it in. */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div>
        <label className="label" htmlFor="name">
          Your name *
        </label>
        <input id="name" name="name" required autoComplete="name" className="field" />
      </div>
      <div>
        <label className="label" htmlFor="phone">
          Phone *
        </label>
        <input id="phone" name="phone" type="tel" required autoComplete="tel" className="field" />
      </div>
      <div>
        <label className="label" htmlFor="email">
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="email" className="field" />
      </div>
      <div>
        <label className="label" htmlFor="city">
          City
        </label>
        <input id="city" name="city" autoComplete="address-level2" className="field" placeholder="e.g. Woodstock" />
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="service">
          Project
        </label>
        <select id="service" name="service" className="field" defaultValue="">
          <option value="" disabled>
            Choose a service
          </option>
          {SERVICES.map((s) => (
            <option key={s.slug}>{s.title}</option>
          ))}
          <option>Something else</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="message">
          Tell us about your project *
        </label>
        <textarea id="message" name="message" required rows={5} className="field resize-y" />
      </div>
      <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className="btn btn-red lux-shine disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Send request"}
        </button>
        <p className="text-sm text-muted">
          We only use your details to reply.{" "}
          <Link href="/privacy/" className="underline hover:text-ink">
            Privacy policy
          </Link>
        </p>
      </div>
      {status === "error" && (
        <p className="rounded-xl bg-brick/10 px-4 py-3 text-sm text-brick-dark sm:col-span-2" role="alert">
          Sorry, your request didn&apos;t go through. Please call{" "}
          <a href={SITE.phones[0].href} className="font-semibold underline">
            {SITE.phones[0].label}
          </a>{" "}
          or email{" "}
          <a href={`mailto:${SITE.email}`} className="font-semibold underline">
            {SITE.email}
          </a>
          .
        </p>
      )}
    </form>
  );
}
