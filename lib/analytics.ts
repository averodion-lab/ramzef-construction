/* Google Analytics events. gtag only exists after the visitor pressed Accept
   in the cookie choice (components/CookieConsent.tsx); otherwise these do
   nothing. Never send names, phone numbers, emails or messages: only what
   kind of lead it was and where it came from. In GA, generate_lead,
   phone_call and email_click are marked as key events (leads). */
type Gtag = (command: "event", name: string, params?: Record<string, string | number>) => void;

export function track(name: string, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === "function") gtag("event", name, { page_path: window.location.pathname, ...params });
}

/** Counts taps on phone and email links anywhere on the site. Returns a cleanup function. */
export function trackContactClicks() {
  const onClick = (e: MouseEvent) => {
    const a = (e.target as Element | null)?.closest?.("a[href^='tel:'], a[href^='mailto:']");
    if (!a) return;
    const tel = a.getAttribute("href")!.startsWith("tel:");
    track(tel ? "phone_call" : "email_click", { link_location: a.closest("header,footer,section")?.tagName.toLowerCase() || "page" });
  };
  document.addEventListener("click", onClick, { capture: true });
  return () => document.removeEventListener("click", onClick, { capture: true });
}
