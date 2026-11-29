"use client";

import { useState } from "react";
import { SERVICES, SITE } from "@/lib/site";

/** Estimate request form. The site is static (no server), so for now sending
 *  opens the visitor's email app with the message filled in, addressed to the
 *  business. TODO: connect a form service (see README, "Contact form") so
 *  messages arrive without the visitor's email app. */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const get = (k: string) => String(f.get(k) ?? "").trim();
        const subject = `Estimate request: ${get("service") || "Home project"} (${get("name")})`;
        const body = [
          `Name: ${get("name")}`,
          `Phone: ${get("phone")}`,
          `Email: ${get("email")}`,
          `City: ${get("city")}`,
          `Project: ${get("service")}`,
          "",
          get("message"),
        ].join("\n");
        window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setSent(true);
      }}
    >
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
        <button type="submit" className="btn btn-red lux-shine">
          Send request
        </button>
        {sent ? (
          <p className="text-sm text-muted" role="status">
            Your email app should open with the message ready. If it didn&apos;t, call us or write to {SITE.email}.
          </p>
        ) : (
          <p className="text-sm text-muted">We&apos;ll get back to you as soon as we can.</p>
        )}
      </div>
    </form>
  );
}
