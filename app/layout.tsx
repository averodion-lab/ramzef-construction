import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import CookieConsent from "@/components/CookieConsent";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { abs, businessLd, INDEXABLE, OG, SITE_URL, websiteLd } from "@/lib/seo";
import { SITE } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });

export const viewport: Viewport = { themeColor: "#1a1a1a" };

/* Site-wide defaults; each page sets its own title, description, canonical
   link and preview image with pageMeta() from lib/seo.ts. */
export const metadata: Metadata = {
  metadataBase: new URL(new URL(SITE_URL).origin),
  title: { default: `Home Remodeling in Atlanta, GA | ${SITE.name}`, template: `%s | ${SITE.name}` },
  description:
    "Family-owned remodeling contractor for kitchens, bathrooms, basements and decks in the Atlanta metro, North and South Georgia and the Alabama lakes. Free estimates.",
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  category: "Home improvement",
  formatDetection: { telephone: true, email: true, address: false },
  robots: INDEXABLE
    ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
    : { index: false, follow: true },
  openGraph: { siteName: SITE.name, type: "website", locale: "en_US", images: [{ url: abs(OG.home), width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
  publisher: SITE.name,
  referrer: "strict-origin-when-cross-origin",
  // Search Console / Bing Webmaster ownership codes, set at build time on the real domain.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
  },
  // Local-search hints: the business is in Georgia, centred on Atlanta.
  other: { "geo.region": "US-GA", "geo.placename": "Atlanta, Georgia", "geo.position": "33.749;-84.388", ICBM: "33.749, -84.388" },
};

/* Content Security Policy. GitHub Pages can't send security headers, so it is
   set in a meta tag: the page may only load code, styles, fonts and videos from
   this site, map tiles from OpenStreetMap, and send the form to FormSubmit.
   Anything injected from elsewhere is blocked. Inline scripts stay allowed
   because Next.js needs them on a static export. Production only (the dev
   server needs eval). When adding a new outside service, add it here. */
// Google Analytics hosts, allowed only when an analytics ID is set (it still
// loads only after the visitor accepts cookies: components/CookieConsent.tsx).
const GA = process.env.NEXT_PUBLIC_GA_ID ? " https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com" : "";
const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${GA}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: https://tile.openstreetmap.org${GA}`,
  "media-src 'self'",
  "font-src 'self' data:",
  `connect-src 'self' https://formsubmit.co${GA}`,
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://formsubmit.co",
  "upgrade-insecure-requests",
].join("; ");

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${cormorant.variable} ${montserrat.variable} h-full antialiased`}>
      {process.env.NODE_ENV === "production" && (
        <head>
          <meta httpEquiv="Content-Security-Policy" content={CSP} />
        </head>
      )}
      <body className="film-grain flex min-h-full flex-col">
        <JsonLd data={[businessLd, websiteLd]} />
        {/* Without JavaScript nothing scrolls into view, so show everything. */}
        <noscript>
          <style>{".lux-rise,.lux-clip,.lux-settle,.lux-grow{opacity:1!important;transform:none!important;clip-path:none!important}"}</style>
        </noscript>
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
