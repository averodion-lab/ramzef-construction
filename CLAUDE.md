# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project

Marketing website for **Ramzef Construction LLC**, a family-owned home remodeling company in Georgia (kitchens, bathrooms, basements, decks, interiors, exteriors). It replaces the WordPress site at https://ramzefconstructionllc.com. The goal is leads: visitors should call or request a free estimate.

- **Look and motion** are taken from the owner's other project, `/Users/rodionaverianov/TravelWebSite/frontend` (components in `components/lux/`, CSS in `app/globals.css`). When the owner asks for "the animation from the travel site", look there first and port it.
- **Colors, business name and logo** come from the old WordPress site. Keep them.
- kovsk.com is the second design reference (owner's pick): announcement bar, pill buttons, two-tone headings that fill with colour on scroll (`TwoTone`), review badges, service area on a real map (`ServiceArea` + `GeorgiaMap`: Leaflet, darkened OpenStreetMap tiles, Georgia outline from `lib/georgia.json`), FAQ (`Faq`).
- The owner likes: the showreel from https://kovsk.com (`Showreel`: coverflow of portrait cards, centre one plays with story dashes, auto-advances), placed directly under the full-screen hero, videos only. The hero stays the original left-aligned deck-photo design: the owner rejected a centred kovsk-style hero. Also liked: the pinned scroll where four room photos change with their text (`StepInside`), the room photos (`RoomsCollage`, now a kovsk-style fan of big tilted cards that visitors turn sideways (swipe, drag, trackpad, arrow buttons/keys; page scrolling does not move it), its floating boxes naming the room in the middle card; cards are not links, owner's request 2026-12-22), the values circle (`Values`), and the rolling numbers.

## Stack

Next.js 16 (App Router, TypeScript) + Tailwind CSS v4, exported as a **static site** (`output: "export"` → `out/`). No backend and no database. Photos are pre-resized to WebP by `scripts/optimize-images.mjs`; `lib/image-loader.ts` serves those copies to `<Image>`.

## Commands

```bash
npm run dev     # http://localhost:3220 (ports 3000, 3100 and 3210 are used by the owner's other projects)
npm run lint && npx tsc --noEmit && npm run build
```

Run all three checks before saying work is done. For anything visual, check it in the browser at desktop width and at 390px phone width, and make sure nothing scrolls sideways.

## Deploy

Live at **https://ramzefconstruction.com** (GitHub Pages, custom domain; repo variable `SITE_DOMAIN=ramzefconstruction.com`, DNS at GoDaddy: 4 A records to 185.199.108-111.153, `www` CNAME to averodion-lab.github.io). The old domain ramzefconstructionllc.com should forward to it. Pushing to `main` deploys via GitHub Actions. Files outside `<Image>` (videos, posters) must get the base path: see `asset()` in `components/Showreel.tsx`.

**Switching to the real domain** (GitHub Pages): set the repo variable `SITE_DOMAIN` (e.g. `gh variable set SITE_DOMAIN --body ramzefconstructionllc.com`). The workflow then builds with no base path, `NEXT_PUBLIC_SITE_URL=https://<domain>`, `NEXT_PUBLIC_INDEXABLE=true`, and writes `out/CNAME`. Also set the custom domain in the repo's Pages settings and point DNS at GitHub Pages (A records 185.199.108-111.153, `www` CNAME to averodion-lab.github.io). Don't set `SITE_DOMAIN` before DNS is ready, or the preview redirects to a domain that doesn't answer. Optional variables `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION` add the Search Console / Bing ownership tags. `public/faq/` and `public/reviews/` forward the old WordPress addresses to the home page sections.

## SEO

Each service has its own page (`app/services/[slug]/page.tsx`, content in `SERVICES`). Never add a fact to a service page that the owner hasn't confirmed (prices, timelines, warranties, licenses, permits). Use `pageMeta()` from `lib/seo.ts` for every new page's metadata, add the page to `app/sitemap.ts`, and keep one keyword-bearing `<h1>` per page. Titles stay under about 60 characters, descriptions about 150. The preview is `noindex` on purpose; indexing is switched on with `NEXT_PUBLIC_INDEXABLE=true` only on the real domain. Never add review stars (aggregateRating) to the business schema: Google treats self-published review markup as spam.

## Blog

Posts live in `lib/blog.ts` (`POSTS`) and render at `/blog/<slug>/` with BlogPosting structured data. Each post links to its service page and has a mid-article estimate prompt. To add one: add it to `POSTS`, add an OG line to `scripts/og-images.mjs` (`blog-<slug>`) and run it. Same rule as the service pages: general advice only, no invented numbers, prices or claims about Ramzef.

## Conventions

- **All business content lives in `lib/site.ts`** (phones, email, area, services, photos, videos, Google reviews in `REVIEWS`). Don't hard-code a phone number or email anywhere else.
- **Palette tokens** (in `app/globals.css` `@theme`): `cream` background, `sand` alternate sections, `ink` / `coal` dark, `brick` red accent (`brick-dark` hover, `brick-light` on dark backgrounds) used ONLY for action buttons, hover feedback and the logo (owner asked for less red; labels are `text-muted`/`text-stone`, accent words have no color or `text-stone` on dark), `stone` logo beige for labels on dark, `muted` body grey, `line` borders. Don't introduce new colors.
- **Type:** `font-display` (Cormorant Garamond) for headings; Montserrat for body. **No italics anywhere** and **no small label above a heading** ("What we do", "Our work") or filler lines such as "No stock photos": the owner had them all removed (2026-12-27). `.lux-label` (small spaced capitals) is only for links, navigation, form/contact field names and stats. Numbers are straight (lining) site-wide via `html { font-variant-numeric: lining-nums }`; the phone number is always Montserrat, never the serif (owner disliked the crooked old-style figures). Hyphens in headings are straight too: the "Straight Dash" font in `globals.css` replaces Cormorant's slanted hyphen; keep it first in `--font-display`.
- **Motion classes:** wrap an element in `<InView>` and give it `lux-rise` (fade up), `lux-clip` (unveil from the bottom), `lux-settle` (slow zoom out) or `lux-grow` (line draws). Every effect must have a `prefers-reduced-motion` fallback.
- Custom CSS classes go inside `@layer components` in `globals.css`, so Tailwind utilities like `hidden` or `sm:inline-flex` can override them.
- Internal links end with a slash (`/services/`), because `trailingSlash: true` is set.
- Photos are real project photos only: no stock images. Exception: the home hero (`public/images/hero/deck-house-forest.jpg`) is the old site's photo, kept because the owner asked for it. New photos go in `public/images/<room>/` as `.jpg` (convert HEIC with `sips`), and get an entry in `PHOTOS` with a descriptive `alt`.
- Videos are muted H.264 MP4s with a `.jpg` poster, under about 6 MB each (see README for the ffmpeg command). They play in the `Showreel` (slides in `REEL`), only while it is on screen.
- **Logo:** use `components/Logo.tsx` (`<Logo />` with wordmark, `<Mark />` house only), a vector redraw of the original. Don't use the PNGs in `public/brand/` on the page: they have a white box behind the house.
- Phones: keep sections compact (two-column icon grids, short lines). The footer has its own compact centred phone layout (`Footer`).
- Reviews never move on their own: `ReviewRail` is a still row visitors swipe, drag or page with arrows.
- Write site copy in plain, warm, confident English. No made-up claims, awards, licenses or reviews.

## Decisions made with the owner

- The owner removed the big dark service cards and the featured-restoration section from the home page; "What we do" is now a compact icon list (`WhatWeDo`). The late-1800s restoration lives in the portfolio (category `restoration`) and the showreel. The owner calls it a big, hard project; photos IMG_3107 (during) and IMG_3826 (after), videos IMG_3819 and IMG_3829.

- Reviews in `REVIEWS` are real Google reviews pasted by the owner (Nov 2026). Never invent or edit their meaning; shortening at a sentence boundary is fine. The owner ("Emmanuel", also called "Manny" or "Manuel" in reviews) runs the crew.
- The About page has no values circle (owner removed it there; it stays on the home page).
- From the kovsk ideas preview (`/design-ideas/`), the owner picked **A, the project timeline card** (`ProcessCard`, now the home "How it works"). Ideas B–F are not approved yet; show new ideas on that preview page first and wait for the owner's pick.
- No video at the top of the home page: the owner prefers the old site's deck photo there.

## SEO notes

Every page passes `keywords` to `pageMeta()` (services: `keywords` in `SERVICES`; posts: `keywords` in `POSTS`); `BASE_KEYWORDS` in `lib/seo.ts` are added to all. Blog posts use `article` for Open Graph. Layout adds geo tags (US-GA, Atlanta), verification tags from env, `app/manifest.ts` and `app/apple-icon.png`. Service pages link to their blog posts. With the company name, `<title>` must stay under ~60 characters: page titles ≤ ~38.

## Video pages, Bing and IndexNow

Every video in `VIDEOS` has a watch page at `/project-videos/<file name>/` with VideoObject markup (`videoLd` in `lib/seo.ts`) and a video sitemap entry; `/project-videos/` lists them by service. A new video needs `name` (search title), `date` and `seconds` (`ffprobe`), and must be in a service's `videos` list. `app/sitemap.ts` also lists project photos (image sitemap). After each deploy on the real domain the workflow pings IndexNow (Bing, ChatGPT search) with every sitemap URL; the key file is `public/e80fa67fcd81e1d3722e56a2d727119e.txt` (keep it).

Bing Webmaster Tools: site verified 2026-12-19 (ramzefconstruction@gmail.com, via the `BING_SITE_VERIFICATION` repo variable meta tag; keep it) and sitemap submitted.

## Google Business Profile and Bing Places (2026-12-19)

GBP (location 4818994398371132544, managed by ramzefconstruction@gmail.com, edited in Safari as /u/5): primary category Remodeler; additional Kitchen remodeler, Bathroom remodeler, Deck builder, General contractor. Service area: Georgia, Atlanta, Blue Ridge, Canton, Woodstock, Alpharetta, Roswell, Marietta, Kennesaw, Cumming. Street address hidden (service-area business; it is the owner's home). Roofing and concrete services removed (owner: concrete only as part of a deck). Deck, porch, basement and restoration services added. New description (family-owned remodeler and general contractor in Canton). 21 project photos uploaded from `marketing/gbp-photos/`. Facebook link set to facebook.com/Ramzefconstructionllc.
`/service-areas/` (2026-12-22) lists the GBP towns from `TOWNS` in `lib/site.ts` (Canton home base, `BASE_TOWN`); the business schema uses them as `areaServed` and Canton as `addressLocality` (town only, never the street). Keep `TOWNS` in step with the GBP service area. Separate town pages only once the owner says which projects were in which town.
Bing Places listing imported from GBP with weekly sync (edit GBP, not Bing); address hidden there too.

## Search Console

Domain property `ramzefconstruction.com` in ramzefconstruction@gmail.com's Search Console, verified by a TXT record at GoDaddy (keep it). Sitemap submitted 2026-12-09.

## Cookies and analytics

`components/CookieConsent.tsx` asks every new visitor to Accept or Decline analytics cookies (choice in localStorage, reopened by "Cookie settings" in the footer). Nothing tracking loads before Accept. Google Analytics 4: account "Ramzef Construction", property ramzefconstruction.com (New York time), web stream ID `G-EV0L7YCJH0`, created 2026-12-22 in ramzefconstruction@gmail.com (Safari /u/5). It is the repo variable `GA_MEASUREMENT_ID`; it loads only for visitors who accepted, and `layout.tsx` adds the Google hosts to the CSP. The privacy page describes this; keep it in step. Lead events (`lib/analytics.ts`): `generate_lead` when the estimate form sends, `phone_call` / `email_click` on tel:/mailto: taps; marked as key events in GA. Never send personal details in events.

## Marketing and ads

All marketing knowledge (business facts, claim rules, brand, GA4/Search Console/Bing/GBP IDs, ad playbook, competitor research, asset inventory) lives in the project skill `.claude/skills/ramzef-marketing/` — load it for any marketing work and keep it updated. Picture ads: `marketing/ads/build.mjs` (HTML → JPG via headless Chrome, output in `marketing/ads/out/`). Video ads: Remotion project `marketing/video/` (`npm run dev` to preview, `npx remotion render <id> out/<id>.mp4`; run `sync-media.sh` first; renders are git-ignored). Both folders are excluded from the site's lint and tsc. Remotion is free only for teams of up to 3 people.

## Security

Static site, no server or login. `app/layout.tsx` sets a Content Security Policy meta tag (production only): only this site, OpenStreetMap tiles and FormSubmit are allowed. Add any new outside service to `CSP` or it will be blocked. GitHub Pages can't send security headers; Cloudflare in front is the upgrade path.

## Open questions for the owner

- May the old site's hero photo be used (license)?
- Contact form: FormSubmit, activated for https://ramzefconstruction.com/contact/ (2026-12-09), posts to the private ID `4ab77abce661841a6055c069262a8c82`. Activation is per website address; a new domain needs a new activation (click the newest email only).
- Social profiles (Facebook, Instagram, Google Business Profile) are in `SITE.social`; shown by `Social` in the footer and contact page, and as `sameAs` in the business schema.
- The owner removed the (678) 736-0315 number (2026-12-09); the only phone is (678) 525-1010.
- The owner declined the floating mobile call button (idea F).
- Hosting and the domain switch from WordPress have not been decided.

## Source material

- Original photos and videos: `/Users/rodionaverianov/Desktop/ramzef photos` (HEIC, JPEG, MOV).
- Old site content: ramzefconstructionllc.com (WordPress, Kadence theme). Logo files were downloaded from its media library into `public/brand/`, and family photos into `public/images/story/`.
- Reference screenshots: `references/`.
