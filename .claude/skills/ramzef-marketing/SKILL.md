---
name: ramzef-marketing
description: Everything about marketing Ramzef Construction (family remodeler in Canton, GA; owner Emmanuel "Manny"): business facts and the rules on claims, brand colours/fonts/logo, the website and its SEO, Google Analytics 4 + lead events, Search Console, Bing Webmaster Tools + IndexNow, Google Business Profile, Bing Places, and how to make picture and video ads that turn into real leads (formats, hooks, templates, competitor patterns, landing page, tracking). Use for any Ramzef marketing, SEO, analytics, ad, social post, video, flyer or campaign work, or when the user says "Manny", "Ramzef" or "the client" in a marketing context.
---

# Ramzef marketing

The user runs a marketing agency; Ramzef Construction is their client. Say "the client's business" / "Manny's business", never "your business". Domain, code and hosting stay in agency accounts; the business Google account (ramzefconstruction@gmail.com) holds Search Console, Analytics, the Google Business Profile and the inbox.

## Hard rules (apply to every piece of marketing)

1. **Real work only.** Photos and videos must be Manny's own projects (`public/images/`, `public/videos/`). No stock photos. AI images only for neutral backgrounds or graphics, never shown as a project.
2. **No invented facts.** No prices, discounts, timelines, warranties, licenses, insurance, awards, "#1", "best in Atlanta" or years in business unless the owner confirmed them. Allowed facts are in [business.md](business.md).
3. **Reviews are real quotes only** (from `REVIEWS` in `lib/site.ts`). They may be shortened at a sentence boundary, never reworded. First name + last initial as on Google. Never review stars in schema markup.
4. **Never publish the owner's home address** (it's in Canton; the profile shows a service area only). The town "Canton" is fine.
5. **One offer:** free in-home estimate. One phone: (678) 525-1010. One site: ramzefconstruction.com.
6. **Ad accounts, budgets and publishing are the user's call.** Prepare creatives and drafts; never launch, spend or post without explicit approval. New campaigns start paused.
7. The user types their own passwords and codes; never ask for them.

## Where to look

| Need | File |
|---|---|
| Business facts, services, towns, reviews, what we may claim | [business.md](business.md) |
| Colours, fonts, logo, look and voice | [brand.md](brand.md) |
| Website, SEO, Analytics, Search Console, Bing, GBP, Bing Places, IndexNow, IDs | [channels.md](channels.md) |
| Ads that turn into leads: formats, hooks, templates, landing page, tracking, competitor patterns | [ads.md](ads.md) |
| Photo and video inventory (what exists, before/after pairs, best shots) | [assets.md](assets.md) |

## Workflow for creative work

1. Read [brand.md](brand.md) and [ads.md](ads.md); pick assets from [assets.md](assets.md).
2. Picture ads: HTML templates rendered to PNG/JPG at exact sizes (`marketing/ads/`), or Canva if connected. Videos: Remotion project in `marketing/video/` (skills `remotion-best-practices`, `ffmpeg`, `video-design`).
3. Check every frame against the hard rules, render a contact sheet, look at it, fix, then show the user.
4. Every ad points to the free-estimate landing page with UTM tags (see [ads.md](ads.md)) so leads show up in GA4.
