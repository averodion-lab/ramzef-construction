# Ramzef Construction website

The new website for **Ramzef Construction LLC**, a family-owned remodeling company serving the Atlanta metro area, North Georgia and South Georgia. It replaces the WordPress site at ramzefconstructionllc.com.

- **Design and animations** come from the owner's TravelWebSite project: scroll-in reveals, the pinned "step inside" room scroll, the photo collage, rolling numbers and the values circle.
- **Colors, name and logo** come from the old site: red `#c62828` / `#e53935`, charcoal `#1a1a1a`, and the logo's warm stone `#d8c2a4`.
- **Text** (services, About story, contact details) comes from the old site, with typos fixed. **Reviews** are the business's real Google reviews.
- **Photos and videos** are the owner's real project photos, sorted by room. The one exception is the home page's top photo (`public/images/hero/deck-house-forest.jpg`), carried over from the old site at the owner's request.

## Pages

| Page | What's on it |
|---|---|
| `/` Home | Full-screen hero on the old site's deck photo, the video showreel right under it (after kovsk.com), lit-up "who we are" line, 4-room pinned scroll (kitchens, bathrooms, basements, decks), rolling numbers, room-by-room collage, "what we do" icons, before/after slider, values circle, project timeline card (how it works), Google reviews with badges, service-area map, FAQ, call to action |
| `/services/` | Overview of all seven services, each linking to its own page |
| `/services/<slug>/` | One page per service (kitchen-remodeling, bathroom-remodeling, basement-finishing, deck-building, interior-remodeling, exterior-remodeling, historic-restoration): intro, what's included, photos, videos, before/after, matching Google reviews, FAQ. Content lives in `SERVICES` in `lib/site.ts` |
| `/portfolio/` | Filterable photo grid (`?room=kitchens`, `bathrooms`, `basements`, `outdoor`, `interiors`, `exterior`) with a full-screen viewer, before/after slider and the showreel |
| `/about/` | The founder's story with family photos, mission, vision and values |
| `/design-ideas/` | Private preview of design ideas for the owner to pick from (not linked, not indexed). Delete before launch. |
| `/privacy/` | Privacy policy (linked from the footer and the form) |
| `/contact/` | Phones, email, service area and an estimate request form |

## Run it

Needs Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:3220
npm run lint
npm run build      # writes the finished site to out/
npm start          # serves out/ on http://localhost:3220
```

`npm run dev` and `npm run build` first make phone, tablet and desktop WebP copies of every photo (`scripts/optimize-images.mjs` → `public/_img/`, git-ignored).

## Change content

Almost everything lives in **`lib/site.ts`**:

- Phone numbers, email and service area: `SITE`
- Services and each service page's text (intro, what's included, FAQ, which reviews and videos): `SERVICES`
- Before/after pairs: `lib/before-after.ts`
- Photos: `PHOTOS`. To add one, put a `.jpg` in `public/images/<room>/` and add a line here.
- Videos: `VIDEOS`, with files in `public/videos/`
- Showreel slides (videos only; order and titles): `REEL`
- Google reviews: `REVIEWS` (first name + last initial)
- FAQ: `FAQ`. Service-area map: `components/GeorgiaMap.tsx` (Leaflet with OpenStreetMap tiles; the state outline is `lib/georgia.json`). The map credit "© OpenStreetMap contributors" must stay visible.

The section text on the home page is in `app/page.tsx`.

### Adding new photos or videos from a phone

iPhone photos are often `.heic` and videos `.mov`. Convert them before adding them:

```bash
sips -s format jpeg -s formatOptions 85 -Z 2000 IMG_1234.heic --out public/images/kitchens/new-kitchen.jpg
ffmpeg -i IMG_1234.MOV -an -vf "scale='if(gt(iw,ih),1280,-2)':'if(gt(iw,ih),-2,1280)'" \
  -c:v libx264 -crf 27 -pix_fmt yuv420p -movflags +faststart public/videos/new-clip.mp4
ffmpeg -ss 1 -i public/videos/new-clip.mp4 -frames:v 1 public/videos/new-clip.jpg   # poster
```

## Hosting

**Live preview:** https://averodion-lab.github.io/ramzef-construction/ (GitHub Pages, repo `averodion-lab/ramzef-construction`).
Every push to `main` rebuilds and redeploys it automatically (`.github/workflows/deploy.yml`, which sets `NEXT_PUBLIC_BASE_PATH=/ramzef-construction` because Pages serves the site from that sub-folder). On a custom domain, leave the base path empty.


`npm run build` produces plain files in `out/`, so no server is needed. Any static host works, including Cloudflare Pages, Netlify or the current web host's `public_html`. To switch the domain from WordPress, point `ramzefconstructionllc.com` at the new host once the site is approved. Keep the WordPress backup until then.

## SEO

Everything search-related lives in `lib/seo.ts`:

- **Per-page tags:** each page calls `pageMeta()` for its title, description, canonical link and link-preview image (Open Graph and Twitter).
- **Structured data (JSON-LD):** business (`HomeAndConstructionBusiness`) and website on every page, FAQ on home, services on `/services/`, breadcrumbs on inner pages. Rendered by `components/JsonLd.tsx`.
- **`/sitemap.xml` and `/robots.txt`:** generated from `app/sitemap.ts` and `app/robots.ts`. Add new pages to the sitemap list.
- **Link-preview images:** 1200 × 630 in `public/og/`, made by `node scripts/og-images.mjs`. Rerun it after changing the photos or text there.

**The GitHub Pages preview is deliberately `noindex`** so Google doesn't index the github.io copy and later treat the real domain as a duplicate. On launch day, build with:

```bash
NEXT_PUBLIC_SITE_URL=https://ramzefconstructionllc.com
NEXT_PUBLIC_INDEXABLE=true
# and no NEXT_PUBLIC_BASE_PATH
```

Then submit `https://ramzefconstructionllc.com/sitemap.xml` in Google Search Console. The page addresses (`/services/`, `/about/`, `/portfolio/`, `/contact/`) match the old WordPress site, so existing Google listings carry over.

## Contact form

The estimate form (`components/ContactForm.tsx`) sends through **FormSubmit** (formsubmit.co), a free form-to-email service that needs no server or account. Requests arrive in ramzefconstruction@gmail.com as an email titled "New estimate request: …".

**One-time activation:** the very first request sent from the live site makes FormSubmit email an activation link to ramzefconstruction@gmail.com (check spam too). Nothing is delivered until the owner clicks it. A hidden spam-trap field filters out most bots.

The privacy policy is at `/privacy/` (`app/privacy/page.tsx`). Update it if analytics, cookies or new services are added.

## Before going live: open items

- [ ] Confirm the home page photo may be used: it came from the old site's template and looks like a licensed stock photo (Envato-style file name). If the license belonged to the web designer, replace it with a real project photo.
- [ ] Add a link to the Google Business profile so visitors can read and leave reviews.
- [ ] Confirm the home page numbers ("100% of projects finished", "6 services", "3 regions", "2 generations").
- [ ] Send one test request from the live contact form and click FormSubmit's activation email.
- [ ] Add Google Business / Facebook / Instagram links if wanted.
- [ ] Get more before/after pairs (now 3: bathroom vanity, shower & tub, exterior). Add them in `PAIRS` in `components/BeforeAfterTabs.tsx`, photos in `public/images/before-after/`.

## Folders

```
app/                 pages: home, services, portfolio, about, contact, 404
components/          Header, Footer, Logo (vector mark), PageHero, CtaBand, RoomsCollage, WhatWeDo,
                     Values, BeforeAfter, Showreel, ProcessCard, Gallery, Testimonials, ServiceArea, Faq, ContactForm
components/motion/   InView, StepInside, LitStatement, RollingNumber, useScrollProgress
lib/site.ts          all business content
lib/image-loader.ts  points <Image> at the pre-made WebP sizes
public/images/       project photos by room, plus story/ (family photos)
public/videos/       web-ready MP4 clips and posters
public/brand/        logo.png, logo-full.png (original raster logos; the site uses the vector redraw in components/Logo.tsx)
references/          design reference screenshots
scripts/             optimize-images.mjs
```
