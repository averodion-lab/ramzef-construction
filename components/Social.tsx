import { SITE } from "@/lib/site";

const ICONS: Record<string, React.ReactNode> = {
  Facebook: <path d="M14 8.5V6.8c0-.8.5-1 .9-1H17V2.1L14.1 2C10.9 2 10.2 4.4 10.2 6v2.5H8v3.8h2.2V22h3.8v-9.7h2.9l.4-3.8H14Z" />,
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.6" r="1.2" />
    </>
  ),
  Google: (
    <path d="M21.6 10.2H12v3.9h5.5c-.5 2.5-2.6 4-5.5 4a6.1 6.1 0 1 1 3.9-10.8l2.9-2.8A10 10 0 1 0 12 22c5.6 0 9.9-4 9.9-9.7 0-.7-.1-1.4-.3-2.1Z" />
  ),
};

/** Round icon links to the business's Facebook, Instagram and Google profile. */
export default function Social({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const ring =
    tone === "dark"
      ? "border-white/15 bg-white/5 text-cream/85 hover:border-cream hover:bg-cream hover:text-ink"
      : "border-ink/15 bg-white text-ink hover:border-ink hover:bg-ink hover:text-cream";
  return (
    <ul className={`flex gap-3 ${className}`}>
      {SITE.social.map((s) => (
        <li key={s.name}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label={`${SITE.name} on ${s.name}`}
            className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${ring}`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              {ICONS[s.name]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
