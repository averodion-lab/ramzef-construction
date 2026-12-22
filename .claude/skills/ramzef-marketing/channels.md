# Website and channels

## Website (repo `averodion-lab/ramzef-construction`)

- Next.js 16 static export + Tailwind v4, GitHub Pages, custom domain ramzefconstruction.com (DNS at GoDaddy, agency account). Push to `main` deploys. Checks: `npm run lint && npx tsc --noEmit && npm run build`.
- Content lives in `lib/site.ts` (services, photos, videos, reviews, towns) and `lib/blog.ts` (posts). Project rules are in `CLAUDE.md` — read it before code changes.
- Key pages: home, `/services/<slug>/` (7), `/service-areas/` (Canton + towns), `/portfolio/`, `/project-videos/<slug>/` (13 watch pages with VideoObject markup), `/blog/<slug>/`, `/contact/` (estimate form → FormSubmit → ramzefconstruction@gmail.com), `/review/` (→ Google review link), `/privacy/`.
- SEO: `pageMeta()` + JSON-LD in `lib/seo.ts` (HomeAndConstructionBusiness, Canton as addressLocality, towns as areaServed, no aggregateRating ever), sitemap with images + videos, OG images from `scripts/og-images.mjs`.
- Cookie banner (`components/CookieConsent.tsx`): analytics loads only after Accept.

## Google Analytics 4

- Account "Ramzef Construction" (421721654), property ramzefconstruction.com (571333573), New York time, web stream "Ramzef Construction website" (16608888508), **Measurement ID `G-EV0L7YCJH0`** (repo variable `GA_MEASUREMENT_ID`). Created 2026-12-22 in ramzefconstruction@gmail.com.
- **Key events (leads):** `generate_lead` (estimate form sent; param `project`), `phone_call` (tel: tap; param `link_location`), `email_click` (mailto: tap). Code: `lib/analytics.ts`. Never send personal data in events.
- Linked to Search Console (2026-12-22).
- Admin URL: `https://analytics.google.com/analytics/web/?authuser=5#/a421721654p571333573/admin` (Safari, signed in as /u/5).

## Google Search Console

Domain property `ramzefconstruction.com`, verified by GoDaddy TXT record (keep it). Sitemap submitted 2026-12-09.

## Bing Webmaster Tools + IndexNow

- Verified 2026-12-19 via meta tag (repo variable `BING_SITE_VERIFICATION`); sitemap submitted.
- IndexNow key `e80fa67fcd81e1d3722e56a2d727119e` (`public/<key>.txt`, keep). The deploy workflow pings every sitemap URL after each deploy.
- **ChatGPT search runs on Bing results**: ranking on Bing for "service + town" is how the business gets into ChatGPT answers. OAI-SearchBot is allowed in robots.txt.
- New "AI Performance" report in Bing Webmaster Tools shows Copilot/Bing AI citations (not ChatGPT) — check every few weeks for questions to write about.

## Google Business Profile

Location ID 4818994398371132544 (ramzefconstruction@gmail.com, edit in Safari as /u/5). Primary category Remodeler; additional Kitchen remodeler, Bathroom remodeler, Deck builder, General contractor. Service area = the towns in business.md; address hidden. 21 photos uploaded 2026-12-19 from `marketing/gbp-photos/`. Facebook link facebook.com/Ramzefconstructionllc. Habit to recommend: 2–3 new job photos a week + ask every client for a review (QR card).

## Bing Places

Imported from GBP with weekly sync (edit GBP, not Bing); address hidden. ChatGPT does not read Bing Places directly.

## Open items (owner/user)

Facebook page still shows the street address (admin must remove) · forward old domain ramzefconstructionllc.com · Instagram/Facebook website links → new site · Manny's list of which town each project was in (for town project pages) · Apple Business Connect not set up yet · free listings (Houzz, Angi, Yelp, Nextdoor, BBB) not set up yet.
