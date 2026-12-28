# Brand

## Colours (from `app/globals.css`)

| Token | Hex | Use |
|---|---|---|
| ink | `#1a1a1a` | dark backgrounds, main text |
| coal | `#232323` | dark panels |
| cream | `#f7f4ef` | light background, text on dark |
| sand | `#eee8e0` | alternate light sections |
| stone | `#d8c2a4` | warm beige of the logo lettering; labels/accents on dark |
| brick | `#c62828` | red accent: ONLY buttons, call-to-action, logo (owner asked for less red) |
| brick-light | `#e53935` | red on dark backgrounds |
| muted | `#625d57` | secondary text on light |
| line | `#ddd4c8` | hairlines |

Look: warm, premium, calm. Dark charcoal + cream + stone beige, one red call-to-action. No neon, no gradients across hues, no glow.

## Type

- **Headlines:** Cormorant Garamond (serif), regular weight. **No italics anywhere** (the user finds them unprofessional, 2026-12-27); that includes new ads and videos.
- **Body / labels:** Montserrat. Small labels in spaced capitals (`letter-spacing ~0.3em`, uppercase), e.g. "FREE ESTIMATE".
- **Phone numbers and other figures in Montserrat** (lining, straight numbers), never in Cormorant: its old-style numbers look crooked (owner's agency feedback 2026-12-22).
- Fonts are free on Google Fonts; for renders load them locally or via Google Fonts.

## Logo

- `components/Logo.tsx` is the vector logo (red house mark + RAMZEF / CONSTRUCTION wordmark). For ads export it as SVG/PNG from that component, or recreate: house mark red `#e53935`, "RAMZEF" bold spaced caps in stone `#d8c2a4`, "CONSTRUCTION" small spaced caps in red.
- Don't use `public/brand/*.png` on dark backgrounds (white box behind the house).

## Voice

Plain, warm, confident, local. Short sentences. Talk like the owner: "We'll visit, listen, and give you a free, honest estimate." Name the town and the room. No hype words (transform your life, unlock, dream home guaranteed), no exclamation marks in headlines.

## Ad look in one line

Real project photo or video full-bleed, a soft dark gradient where text sits, a serif headline (no italics), a small spaced-caps label (town · project), and a red pill "Free estimate" + phone on the end card.
