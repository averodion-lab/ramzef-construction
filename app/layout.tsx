import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import Footer from "@/components/Footer";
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Kitchen, Bathroom & Basement Remodeling in Georgia`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Family-owned remodeling company in Georgia. Kitchens, bathrooms, basements, decks and interiors across the Atlanta metro area, North and South Georgia. Free estimates.",
  openGraph: {
    siteName: SITE.name,
    type: "website",
    locale: "en_US",
    images: ["/images/kitchens/walnut-waterfall-island.jpg"],
  },
  twitter: { card: "summary_large_image" },
};

const BUSINESS_LD = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/brand/logo-full.png`,
  image: `${SITE.url}/images/kitchens/walnut-waterfall-island.jpg`,
  telephone: "+1-678-736-0315",
  email: SITE.email,
  areaServed: ["Atlanta metropolitan area", "North Georgia", "South Georgia"],
  address: { "@type": "PostalAddress", addressRegion: "GA", addressCountry: "US" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${montserrat.variable} h-full antialiased`}>
      <body className="film-grain flex min-h-full flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BUSINESS_LD) }} />
        {/* Without JavaScript nothing scrolls into view, so show everything. */}
        <noscript>
          <style>{".lux-rise,.lux-clip,.lux-settle,.lux-grow{opacity:1!important;transform:none!important;clip-path:none!important}"}</style>
        </noscript>
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
