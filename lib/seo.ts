import type { Metadata } from "next";
import { BASE_TOWN, SERVICES, serviceUrl, SITE, TOWNS, videoUrl, type Video } from "./site";

/* Search and link-preview settings in one place.

   SITE_URL is the public address the site is served from. It is used for
   canonical links, the sitemap, link previews and structured data.
   - GitHub Pages preview: the deploy workflow sets
     NEXT_PUBLIC_SITE_URL=https://averodion-lab.github.io/ramzef-construction
   - Real launch: set NEXT_PUBLIC_SITE_URL=https://ramzefconstruction.com and
     NEXT_PUBLIC_INDEXABLE=true (and remove the base path).

   INDEXABLE stays false on the preview, so Google does not index the
   github.io copy and later treat the real domain as a duplicate of it. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || SITE.url).replace(/\/$/, "");
export const INDEXABLE = process.env.NEXT_PUBLIC_INDEXABLE === "true";

/** Absolute URL for a site path ("/services/" → https://…/services/). */
export const abs = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const BUSINESS_ID = abs("/#business");

/** Link-preview images (1200 × 630), made by scripts/og-images.mjs. */
export const OG = {
  home: "/og/home.jpg",
  services: "/og/services.jpg",
  portfolio: "/og/portfolio.jpg",
  about: "/og/about.jpg",
  contact: "/og/contact.jpg",
};

/** Search phrases the whole site is about. Google ignores the keywords tag,
 *  but Bing and other engines still read it, and it documents the targets. */
export const BASE_KEYWORDS = [
  "home remodeling Atlanta",
  "remodeling contractor Atlanta GA",
  "home renovation Georgia",
  "general contractor North Georgia",
  "family-owned remodeling company",
  "free remodeling estimate",
  SITE.name,
];

/** Per-page metadata: title, description, keywords, canonical link and link preview. */
export function pageMeta({
  title,
  description,
  path,
  image = OG.home,
  absoluteTitle = false,
  keywords = [],
  article,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  absoluteTitle?: boolean;
  /** Page-specific search phrases, listed before the site-wide ones. */
  keywords?: string[];
  /** For blog posts: shown to link previews as an article with its date. */
  article?: { published: string; section: string };
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: [...new Set([...keywords, ...BASE_KEYWORDS])],
    alternates: { canonical: abs(path) },
    openGraph: {
      ...(article
        ? { type: "article" as const, publishedTime: article.published, section: article.section, authors: [SITE.name] }
        : { type: "website" as const }),
      siteName: SITE.name,
      locale: "en_US",
      url: abs(path),
      title: fullTitle,
      description,
      images: [{ url: abs(image), width: 1200, height: 630, alt: `${SITE.name}: ${title}` }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [abs(image)] },
  };
}

/* ---------- Structured data (schema.org JSON-LD) ---------- */

export const businessLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": BUSINESS_ID,
  name: SITE.name,
  legalName: `${SITE.name} LLC`,
  url: abs("/"),
  logo: abs("/brand/logo-full.png"),
  image: abs(OG.home),
  slogan: SITE.tagline,
  description:
    "Family-owned home remodeling contractor based in Canton, Georgia, serving the Atlanta metro, North Georgia, South Georgia and the Alabama lakes: kitchens, bathrooms, basements, decks, interiors and historic restoration.",
  telephone: SITE.phones[0].href.replace("tel:", ""),
  email: SITE.email,
  sameAs: SITE.social.map((s) => s.href),
  contactPoint: SITE.phones.map((ph) => ({
    "@type": "ContactPoint",
    telephone: ph.href.replace("tel:", ""),
    contactType: "customer service",
    areaServed: "US-GA",
  })),
  address: { "@type": "PostalAddress", addressLocality: BASE_TOWN, addressRegion: "GA", addressCountry: "US" },
  areaServed: [
    ...TOWNS.map((t) => ({ "@type": "City", name: t.name, containedInPlace: { "@type": "State", name: "Georgia" } })),
    { "@type": "AdministrativeArea", name: "North Georgia" },
    { "@type": "AdministrativeArea", name: "South Georgia" },
    { "@type": "State", name: "Alabama" },
    { "@type": "State", name: "Georgia" },
  ],
  knowsAbout: [...SERVICES.map((s) => s.title), "Flooring and tile", "Painting and drywall", "Built-ins and closets"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Remodeling services",
    itemListElement: SERVICES.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.text, url: abs(serviceUrl(s)) },
    })),
  },
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": abs("/#website"),
  name: SITE.name,
  url: abs("/"),
  publisher: { "@id": BUSINESS_ID },
  inLanguage: "en-US",
};

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

/** VideoObject for a project video's watch page (Google and Bing video results). */
export function videoLd(v: Video) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": abs(`${videoUrl(v)}#video`),
    name: v.name,
    description: `${v.text} A ${v.title.toLowerCase()} project by ${SITE.name}, a family-owned remodeling company in Georgia.`,
    thumbnailUrl: [abs(v.poster)],
    uploadDate: `${v.date}T12:00:00-05:00`,
    duration: `PT${v.seconds}S`,
    contentUrl: abs(v.src),
    url: abs(videoUrl(v)),
    inLanguage: "en-US",
    isFamilyFriendly: true,
    publisher: { "@id": BUSINESS_ID },
  };
}

export function faqLd(faq: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export const servicesLd = SERVICES.map((s) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": abs(`${serviceUrl(s)}#service`),
  name: s.title,
  serviceType: s.title,
  description: s.text,
  url: abs(serviceUrl(s)),
  image: abs(s.image.src),
  provider: { "@id": BUSINESS_ID },
  areaServed: { "@type": "State", name: "Georgia" },
}));
