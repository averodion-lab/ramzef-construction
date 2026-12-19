# Ramzef Construction website

The website of **Ramzef Construction LLC**, a family-owned remodeling company serving the Atlanta metro area, North Georgia and South Georgia.

**Live at https://ramzefconstruction.com** (it replaced the old WordPress site at ramzefconstructionllc.com).

- **Design and animations** come from the owner's TravelWebSite project (scroll-in reveals, the pinned "step inside" room scroll, the photo collage, rolling numbers, the values circle) and from kovsk.com (showreel, two-tone headings, review badges, FAQ, service-area map).
- **Colors, name and logo** come from the old site: red `#c62828` / `#e53935`, charcoal `#1a1a1a`, the logo's warm stone `#d8c2a4`. Red is used only for action buttons, hovers and the logo.
- **Text** comes from the old site, with typos fixed. **Reviews** are the business's real Google reviews.
- **Photos and videos** are the owner's real project photos. The one exception is the home page's top photo (`public/images/hero/deck-house-forest.jpg`), carried over from the old site at the owner's request.

## Pages

| Page | What's on it |
|---|---|
| `/` Home | Full-screen hero on the deck photo with a trust line (5 stars + Google logo · family-owned · free estimates; no review count, per the owner), the video showreel (13 videos), "who we are" line, 4-room pinned scroll, rolling numbers, room collage, "what we do" icons, before/after slider, values circle, how-it-works card, Google reviews (a still row visitors swipe or page with arrows, plus "See all our reviews on Google"), service-area map, FAQ, call to action |
| `/services/` | Overview of all seven services |
| `/services/<slug>/` | One page per service (kitchen-remodeling, bathroom-remodeling, basement-finishing, deck-building, interior-remodeling, exterior-remodeling, historic-restoration): intro, what's included, photos, videos, before/after, matching reviews, FAQ, links to related blog posts |
| `/portfolio/` | Filterable photo grid (`?room=kitchens`, `bathrooms`, …) with a full-screen viewer, before/after and the showreel |
| `/blog/` | Blog index; posts at `/blog/<slug>/`: how restoration adds value (Dec 7, 2026), how a deck adds value (Dec 8), planning a remodel checklist (Dec 9), bathroom remodel ideas that add value (Dec 13). Newest first. Content in `lib/blog.ts` |
| `/about/` | The founder's story with family photos, mission and vision |
| `/contact/` | Phone, email, service area, social links, "what happens next" steps, a client quote and the estimate form |
| `/privacy/` | Privacy policy |
| `/faq/`, `/reviews/` | Forward the old WordPress addresses to the matching home page sections |
| `/review/` | Forwards to Google's "write a review" form (the review card's QR code points here; not indexed) |
| `/design-ideas/` | Private preview of design ideas (not linked, not indexed, blocked in robots.txt) |

## Run it

Needs Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3220
npm run lint && npx tsc --noEmit && npm run build   # checks + writes the finished site to out/
```

`npm run dev` and `npm run build` first make phone, tablet and desktop WebP copies of every photo (`scripts/optimize-images.mjs` → `public/_img/`, git-ignored).

## Change content

Almost everything lives in **`lib/site.ts`**:

- Phone, email, service area, social profiles: `SITE` (the only phone is (678) 525-1010; the 736-0315 number was removed on 2026-12-09). Never hard-code these anywhere else.
- Services and each service page (text, keywords, FAQ, reviews, videos): `SERVICES`
- Photos: `PHOTOS` (put a `.jpg` in `public/images/<room>/` and add a line)
- Videos: `VIDEOS` (files in `public/videos/`); showreel order and titles: `REEL`
- Google reviews: `REVIEWS`; FAQ: `FAQ`
- Before/after pairs: `lib/before-after.ts` (now 6: spa bath room, spa bath tub, marble & gold bath, bathroom vanity, shower & tub, exterior)
- Blog posts: `lib/blog.ts` (`POSTS`). Each post has an SEO title, description, keywords, date, photos and the service page it links to. Add a matching link-preview line in `scripts/og-images.mjs` (`blog-<slug>`) and run it.

Write only facts the owner has confirmed: no invented prices, timelines, warranties, licenses or awards.

### Adding new photos or videos from a phone

```bash
sips -s format jpeg -s formatOptions 85 -Z 2000 IMG_1234.heic --out public/images/kitchens/new-kitchen.jpg
ffmpeg -i IMG_1234.MOV -an -vf "scale='if(gt(iw,ih),1280,-2)':'if(gt(iw,ih),-2,1280)'" \
  -c:v libx264 -crf 27 -pix_fmt yuv420p -movflags +faststart public/videos/new-clip.mp4
ffmpeg -ss 1 -i public/videos/new-clip.mp4 -frames:v 1 public/videos/new-clip.jpg   # poster
```

Keep videos under about 6 MB (trim with `-t 30` or raise `-crf`). Photos with an EXIF rotation should be saved upright (sharp `.rotate()`).

## Hosting and domain

- **Host:** GitHub Pages, repo `averodion-lab/ramzef-construction`. Every push to `main` rebuilds and redeploys (`.github/workflows/deploy.yml`).
- **Domain:** `ramzefconstruction.com`, registered at GoDaddy (bought 2026-12-09) in the agency's GoDaddy account; the site is built and managed by the agency for the client. The repo variable `SITE_DOMAIN=ramzefconstruction.com` makes the workflow build for the domain (no base path, indexable, writes `out/CNAME`). Without that variable it builds the old github.io preview (hidden from Google).
- **DNS at GoDaddy:** four A records `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; `www` CNAME → `averodion-lab.github.io`. NS, SOA, `_domainconnect` and `_dmarc` records are untouched. TXT `@` `google-site-verification=TNnUHAPD2xfHv7fmv180FsrzFVjSYwsfHyGVoANqSVU` keeps Google Search Console verified: don't delete it.
- **HTTPS:** GitHub's free certificate, "Enforce HTTPS" on. `http://` and `www.` both redirect to `https://ramzefconstruction.com/`; the old github.io address redirects there too.
- **Other domains:** `ramzefconstructionllc.com` (in another GoDaddy account, still shows the old WordPress site) should be forwarded with a permanent 301 to `https://ramzefconstruction.com`. `ramzefconstruction.net` (same account as the .com) can be forwarded the same way.

## SEO

Everything search-related lives in `lib/seo.ts`:

- **Per-page tags:** `pageMeta()` sets the title (page part ≤ ~38 characters, so it stays under 60 with the company name), description (~150 characters), keywords (page keywords + `BASE_KEYWORDS`), canonical link and link preview (Open Graph / Twitter; blog posts as articles with date and section).
- **Site-wide (in `app/layout.tsx`):** geo tags (US-GA, Atlanta), referrer policy, Search Console / Bing verification tags from the repo variables `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION`, web manifest (`app/manifest.ts`), Apple home-screen icon (`app/apple-icon.png`).
- **Structured data (JSON-LD):** business (`HomeAndConstructionBusiness`, with phone, email, service area, services and `sameAs` links to Facebook, Instagram and the Google Business Profile), website, FAQ, services, breadcrumbs, and `BlogPosting` on each post. Never add review stars (aggregateRating): Google treats self-published review markup as spam.
- **`/sitemap.xml` and `/robots.txt`:** from `app/sitemap.ts` and `app/robots.ts` (17 public pages). Add new pages to the sitemap list.
- **Internal links:** service pages link to their blog posts; posts link back to the service and to a free estimate.
- **Link-preview images:** 1200 × 630 in `public/og/`, made by `node scripts/og-images.mjs`.

**Google Search Console** (set up 2026-12-09): Domain property `ramzefconstruction.com`, owned by ramzefconstruction@gmail.com, verified by the DNS TXT record. Sitemap submitted (17 pages found); indexing requested for the home, kitchen, bathroom, basement, deck and contact pages. Check it at search.google.com/search-console for indexing, search queries and errors.

**Bing and video search:** Bing Webmaster Tools is verified (meta tag from `BING_SITE_VERIFICATION`) with the sitemap submitted, and every deploy pings IndexNow (key file `public/e80fa67fcd81e1d3722e56a2d727119e.txt`). Each project video has a watch page at `/project-videos/<name>/` with VideoObject markup; the sitemap lists the videos and project photos.

**Next SEO steps (off the site):** set the Google Business Profile's website to the new domain, add categories, services, service area and weekly photos; collect reviews after every job; list the business with the same name, phone and website on Bing Places, Apple Business Connect, Yelp, Angi, Houzz, Nextdoor and BBB; town pages once the owner names his main towns; a new blog post each month.

## Security

The site is a **static site**: plain files on GitHub's servers, with no database, no admin login, no WordPress and no plugins. Most website attacks (hacked logins, SQL injection, plugin exploits) have nothing to target.

- **HTTPS everywhere** with GitHub's certificate; plain http redirects to https.
- **Content Security Policy** (meta tag in `app/layout.tsx`, production only): pages may only load code, styles, fonts and videos from the site itself, map tiles from OpenStreetMap, and send the form to FormSubmit. Scripts injected from anywhere else are blocked. If a new outside service is added (analytics, chat, embeds), add its address to `CSP` or it will be blocked.
- **Traffic floods (DDoS):** GitHub Pages runs behind a global CDN (Fastly).
- **Dependencies:** `npm audit --omit=dev` reports 0 vulnerabilities (2026-12-09). Nothing from npm runs on a server; it is only used to build the files.
- **Contact form spam:** a hidden spam-trap field; FormSubmit adds its own filtering.
- **Limits of GitHub Pages:** it can't send custom security headers (HSTS, X-Frame-Options, frame-ancestors). For those, plus a firewall and bot protection, put the domain behind **Cloudflare** (free plan): move the nameservers to Cloudflare and add the headers with a Transform Rule.
- **The real risks are the accounts.** Keep two-step verification on the GoDaddy, GitHub and Gmail accounts, keep the GoDaddy domain lock on, and keep auto-renew on so the domain never lapses.

## Contact form

The estimate form (`components/ContactForm.tsx`) sends through **FormSubmit** (formsubmit.co), a free form-to-email service. Requests arrive in ramzefconstruction@gmail.com as "New estimate request: …".

**Activated and working** (2026-12-09) for https://ramzefconstruction.com/contact/; a live test was delivered. The form posts to FormSubmit's private ID for the inbox (`4ab77abce661841a6055c069262a8c82`), so the Gmail address isn't in the page code. FormSubmit activates each website address separately: if the domain ever changes, the first request from the new address triggers a new activation email. Each new request before activation replaces the previous link, so click the newest email and don't send tests in between.

## Open items

- [ ] Forward ramzefconstructionllc.com (and ramzefconstruction.net) to https://ramzefconstruction.com.
- [ ] Update the website link on the Google Business Profile, Facebook and Instagram.
- [ ] Confirm the hero photo may be used (it came from the old site's template).
- [ ] Confirm the home page numbers ("100% of projects finished", "6 services", "3 regions", "2 generations").
- [ ] Owner facts for the sales points: license and insurance, years in business, number of projects, warranty, callback time, business hours.
- [ ] Turn off Safari → Settings → Developer → "Allow JavaScript from Apple Events" (used once to set up the DNS).

## Review card (marketing/review-card/)

A printable card the owner hands out at the final walkthrough: QR code + "Loved your new space?" on the front, logo, thanks and phone on the back.

- `review-card-print-shop.pdf`: 2 pages (front, back), 3.5 × 2 in business card with 0.125 in bleed, for Vistaprint or a local print shop.
- `review-cards-letter-sheet.pdf`: 10 fronts on US Letter (Avery 8371-style) to print at home and cut.
- `review-qr.png` / `review-qr.svg`: the QR code alone, for invoices, yard signs, truck magnets or texts.
- The QR code points to **https://ramzefconstruction.com/review/**, which forwards to Google's "write a review" form (`SITE.reviewUrl` in `lib/site.ts`). If Google's link ever changes, update `SITE.reviewUrl` and the printed cards keep working.
- Edit `card.html` / `sheet.html` and re-export with headless Chrome (`--print-to-pdf`) to change the text.

## Folders

```
app/                 pages: home, services, portfolio, about, blog, contact, privacy, design-ideas; sitemap, robots, manifest, icons
components/          Header, Footer, Logo, Social, PageHero, CtaBand, PostCard, RoomsCollage, WhatWeDo, Values, BeforeAfter(Tabs),
                     Showreel, ProcessCard, Gallery, Testimonials, ReviewRail, ServiceArea, GeorgiaMap, Faq, ContactForm, JsonLd
components/motion/   InView, StepInside, LitStatement, RollingNumber, TwoTone, useScrollProgress
lib/                 site.ts (business content), blog.ts (posts), before-after.ts, seo.ts, image-loader.ts, georgia.json
public/images/       project photos by room, before-after/, story/ (family photos), hero/
public/videos/       web-ready MP4 clips and posters
public/og/           link-preview images
public/faq/, reviews/  redirects from the old WordPress addresses
scripts/             optimize-images.mjs, og-images.mjs
```
