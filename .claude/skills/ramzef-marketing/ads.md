# Ads that turn into real leads

## What local competitors run (Meta Ad Library, Atlanta/Georgia, researched 2026-12-22)

Search the [Meta Ad Library](https://www.facebook.com/ads/library/) (country US, media type video, keywords like "bathroom remodel atlanta", "kitchen remodel georgia", "deck builder georgia") to refresh this.

- **Price-shock story hooks** (most common): "$171/mo for a Bathroom Remodel? That's crazy…" (Precision Bath), "My neighbor paid $11,000… I'd been quoted $18,000" (WestSide Construction), "$8997 for a Kitchen Remodel?" (American Cabinetry), "quoted $28,000… we did it for under $4K" (Quality Cabinet Coatings).
- **Discount / scarcity gimmicks:** "75% off installation + lifetime warranty" (ProjectPal), "up to 50% off… looking for a few homes to trial" (Elite Bath), "selecting 1 Featured Property of the Month" (ProCraft), "$1500 off".
- **Speed:** "shower makeovers in 1–2 days" (Ridgeline, Precision Bath) — acrylic insert companies.
- **Call-outs:** "📍 North Metro Atlanta homeowners…", "Warning: [AREA] homeowners!", town hashtags.
- **Owner on camera** (Precision Bath's Daniel, WestSide's Derryn "family operation") — raw phone video, little design.
- **Aspirational/lifestyle** (premium players): Decksouth — "You didn't work 20–30 years to end up in a forever home with a deck you avoid"; American Cabinetry — "a kitchen that feels straight out of a luxury magazine".
- **Calculators/quizzes:** "Kitchen Cost Calculator – instant price" (The Designery).

**Our gap:** almost nobody pairs *real, high-end finished work* with *premium design*. Competitors look cheap or gimmicky. Ramzef should look like the calm, premium, honest family craftsman: real transformations, real reviews, the owner's face, no fake discounts. We cannot use price hooks (no confirmed prices) — and shouldn't: "No bait and switch" is literally a client quote.

## Proven structure (every video)

1. **Hook, 0–2 s:** the finished room first (or a dramatic "before"), with a 3–6 word text hook. Captions on (most watch muted).
2. **Proof, 2–12 s:** before → after reveal, slow pans, details (hardware, tile, lighting).
3. **Trust, 12–20 s:** a real review line or "family-owned · Canton, GA".
4. **CTA end card, last 2–3 s:** "Free in-home estimate" + (678) 525-1010 + ramzefconstruction.com. Red pill button.

Length: 8–15 s for cold audiences, 20–30 s for retargeting/owner videos. Picture ads: one image, one message, one CTA.

## Honest hooks we can use

- "Same bathroom." → "Before. After."
- "Watch this bathroom come back to life."
- "We don't do one-day shower inserts. We do this." (contrast with insert companies; he does full remodels)
- "No bait and switch." — a client's words (Rob B.).
- "One family has hired us for 15 years." (Craig G.)
- "Built by a family crew in Canton."
- "POV: you finally redid the bathroom you've put off for years."
- "This 1800s house was falling apart. Now look." (restoration)
- "Every photo is our own work. No stock. No filters." (true; avoid "no filters" if colour-graded)
- Call-out lines: "North Georgia homeowners:" / "Cherokee County homeowners:" (towns per project are NOT known — never say a project was in a specific town unless the owner confirmed it).

Never: prices, "% off", "limited spots", "selecting X homes", "lifetime warranty", "1-day", "#1", fake urgency.

## Formats and safe zones

| Placement | Size | Keep text out of |
|---|---|---|
| Reels / Stories / TikTok / Shorts | 1080×1920 (9:16) | top ~250 px and bottom ~420 px (UI, caption, buttons); right ~140 px (Reels buttons) |
| Facebook/Instagram feed | 1080×1350 (4:5) | outer 60 px |
| Square (all networks, Google Display) | 1080×1080 (1:1) | outer 60 px |
| Landscape (YouTube, Google Display) | 1920×1080 / 1200×628 | outer 60 px |

Text on images: keep it short (headline ≤ 6 words); Meta no longer penalises text but less text performs better.

## Design system for ads (matches the site)

Full-bleed real photo/video · soft dark gradient behind text · Cormorant Garamond headline with one italic word · Montserrat spaced-caps label · stone `#d8c2a4` accents on dark · red `#c62828` only on the CTA pill · logo small in a corner · thin "BEFORE / AFTER" labels in spaced caps, split line in cream. Subtle grain is fine; no neon, emojis or starbursts in the creative.

## Lead path and tracking

- Send ads to a dedicated landing page (`/free-estimate/` — build it if missing; until then `/contact/`) with: the same photo, 3 reviews, short form (name, phone, town, project), tap-to-call.
- UTM on every ad URL: `?utm_source=facebook|instagram|google|bing&utm_medium=paid_social|cpc&utm_campaign=<yyyy-mm>-<goal>&utm_content=<ad-id>` → GA4 shows which ad brought each `generate_lead` / `phone_call`.
- Meta instant forms: use "Higher intent" and add qualifiers (project type, town) to filter tire-kickers.
- Speed to lead: Manny calls back within the hour; form emails go to ramzefconstruction@gmail.com.
- Judge ads by cost per booked estimate, not likes or CPL alone. Benchmark: Meta home-improvement median CPL ≈ $43 (WordStream 2026 via Webtonic) — directional only.
- Start: $15–30/day for 2–3 weeks, 3–4 creatives, then scale the winner. Retarget site visitors with before/after and reviews. Exclude past customers.
- Meta may class home-repair ads under the Housing special ad category (limited age/ZIP targeting) — target by radius around Canton.

## Where creatives live

`marketing/ads/` (picture ads: HTML templates + rendered JPG/PNG), `marketing/video/` (Remotion project + renders). Name files `<yyyy-mm>-<concept>-<ratio>.<ext>`.
