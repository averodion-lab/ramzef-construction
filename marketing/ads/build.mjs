// Picture ads for Ramzef Construction. Each ad is an HTML design rendered to
// an exact-size JPG by headless Chrome. Rules and design system:
// .claude/skills/ramzef-marketing/ (brand.md, ads.md). Real project photos only.
//
//   node marketing/ads/build.mjs            # all ads
//   node marketing/ads/build.mjs ba-marble  # ads whose id starts with this
//
// Output: marketing/ads/out/<id>-<ratio>.jpg, plus contact-sheet.jpg.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const OUT = path.join(import.meta.dirname, "out");
const TMP = path.join(import.meta.dirname, ".html");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(TMP, { recursive: true });

const img = (p) => pathToFileURL(path.join(ROOT, "public/images", p)).href;
const SIZES = { "9x16": [1080, 1920], "4x5": [1080, 1350], "1x1": [1080, 1080] };
const PHONE = "(678) 525-1010";

const MARK = `<svg viewBox="0 0 120 110" class="mark" aria-hidden="true">
<path fill-rule="evenodd" fill="#d32f2f" d="M60 3 117 50h-12v57H15V50H3L60 3Zm0 19L27 49v49h66V49L60 22Z"/>
<path fill="#1c1c1c" d="M60 22 93 49v49H27V49L60 22Z"/>
<rect x="31" y="47" width="28" height="22" rx="3" fill="#2a2a2a"/><rect x="61" y="47" width="28" height="22" rx="3" fill="#2a2a2a"/>
<rect x="31" y="73" width="28" height="22" rx="3" fill="#2a2a2a"/><rect x="61" y="73" width="28" height="22" rx="3" fill="#2a2a2a"/>
<g transform="translate(31 47)" fill="none" stroke="#d32f2f" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9h16M6 9v7M9.5 9v7M13 9v7M16.5 9v7M20 6v10"/><path d="M5 16h18M8 19l3-3M13 19l3-3M18 19l3-3"/></g>
<g transform="translate(61 47)" fill="none" stroke="#d32f2f" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h19v2a4 4 0 0 1-4 4h-11a4 4 0 0 1-4-4v-2Z" fill="#d32f2f"/><path d="M8 12V6a2.5 2.5 0 0 1 5 0M9 18l-1 2M20 18l1 2"/></g>
<g transform="translate(31 73)" stroke="#d32f2f" stroke-width="2.2" stroke-linejoin="round"><path d="M12 3h4v3l4 3H8l4-3V3Z" fill="#d32f2f"/><rect x="5" y="12" width="18" height="7" fill="#d32f2f"/><path d="M11 12v7M17 12v7" stroke="#2a2a2a" stroke-width="1.4"/></g>
<g transform="translate(61 73)"><path d="M8 19 18 8" stroke="#d32f2f" stroke-width="3" stroke-linecap="round"/><path d="M14.5 4.5 19 2l4 4-2.5 4.5-6-6Z" fill="#d32f2f"/></g></svg>`;

const LOGO = `<div class="logo">${MARK}<div><div class="w1">RAMZEF</div><div class="w2">CONSTRUCTION</div></div></div>`;
const STARS = `<span class="stars">★★★★★</span>`;

const CSS = (W, H) => `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=Montserrat:wght@400;500;600;700&display=block');
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${W}px;height:${H}px;overflow:hidden;background:#141312}
body{font-family:Montserrat,sans-serif;color:#f7f4ef;position:relative;-webkit-font-smoothing:antialiased;font-variant-numeric:lining-nums}
.ph{position:absolute;inset:0;background-size:cover;background-position:center}
.shade-b{position:absolute;inset:0;background:linear-gradient(180deg,rgba(15,14,13,0) 35%,rgba(15,14,13,.55) 62%,rgba(15,14,13,.94) 100%)}
.shade-t{position:absolute;inset:0;background:linear-gradient(180deg,rgba(15,14,13,.78) 0%,rgba(15,14,13,0) 30%)}
.logo{display:flex;align-items:center;gap:16px}
.mark{width:66px;height:auto}
.w1{font-weight:700;font-size:26px;letter-spacing:.26em;color:#d8c2a4;line-height:1}
.w2{font-weight:600;font-size:11px;letter-spacing:.46em;color:#e53935;margin-top:7px}
.label{font-size:20px;font-weight:500;letter-spacing:.32em;text-transform:uppercase;color:#d8c2a4}
h1{font-family:'Cormorant Garamond',serif;font-weight:400;line-height:.98;letter-spacing:-.005em}
h1 em{font-style:italic;color:#d8c2a4}
.tag{position:absolute;padding:12px 22px;border-radius:999px;font-size:17px;font-weight:600;letter-spacing:.3em;text-transform:uppercase;background:rgba(15,14,13,.78);color:#f7f4ef;border:1px solid rgba(247,244,239,.25)}
.tag.after{background:#f7f4ef;color:#1a1a1a;border-color:#f7f4ef}
.cta{display:flex;align-items:center;gap:26px;flex-wrap:wrap}
.pill{background:#c62828;color:#fff;border-radius:999px;padding:24px 40px;font-size:19px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;white-space:nowrap}
.phone{font-family:Montserrat,sans-serif;font-weight:600;font-size:34px;letter-spacing:.04em;line-height:1;color:#f7f4ef;white-space:nowrap;font-variant-numeric:lining-nums tabular-nums}
.url{font-size:17px;letter-spacing:.18em;color:rgba(247,244,239,.7);text-transform:uppercase}
.divider{position:absolute;background:#f7f4ef}
.stars{color:#f5b301;letter-spacing:.12em}
.quote{font-family:'Cormorant Garamond',serif;font-style:italic;line-height:1.08}
.who{font-size:19px;letter-spacing:.22em;text-transform:uppercase;color:#d8c2a4}
.grain{position:absolute;inset:0;opacity:.07;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
`;

/* ---------- Layouts ---------- */

// Before / after: side by side (square, 4:5) or stacked (9:16).
function beforeAfter({ before, after, bLabel = "Before", aLabel = "After", label, h1, posB = "center", posA = "center" }, ratio) {
  const [W, H] = SIZES[ratio];
  const tall = ratio === "9x16";
  // 9:16 keeps text clear of Reels UI: top ~250px, bottom ~420px, right ~140px.
  const top = tall ? 250 : 64;
  const textH = tall ? 0 : ratio === "4x5" ? 470 : 400;
  const photoTop = tall ? 545 : 0;
  const photoH = tall ? 800 : H - textH;
  const half = tall ? photoH / 2 : W / 2;
  const panels = tall
    ? `<div class="ph" style="top:${photoTop}px;height:${half - 3}px;bottom:auto;background-image:url(${img(before)});background-position:${posB}"></div>
       <div class="ph" style="top:${photoTop + half + 3}px;height:${half - 3}px;bottom:auto;background-image:url(${img(after)});background-position:${posA}"></div>
       <div class="tag" style="left:60px;top:${photoTop + 28}px">${bLabel}</div>
       <div class="tag after" style="left:60px;top:${photoTop + half + 31}px">${aLabel}</div>`
    : `<div class="ph" style="right:auto;width:${half - 3}px;height:${photoH}px;bottom:auto;background-image:url(${img(before)});background-position:${posB}"></div>
       <div class="ph" style="left:${half + 3}px;height:${photoH}px;bottom:auto;background-image:url(${img(after)});background-position:${posA}"></div>
       <div class="tag" style="left:40px;top:${photoH - 84}px">${bLabel}</div>
       <div class="tag after" style="left:${half + 43}px;top:${photoH - 84}px">${aLabel}</div>
       <div class="shade-t" style="height:${photoH}px;bottom:auto"></div>`;
  const text = tall
    ? `<div style="position:absolute;left:60px;right:140px;top:${top}px">${LOGO}<h1 style="font-size:80px;margin-top:34px">${h1}</h1></div>
       <div style="position:absolute;left:60px;right:140px;top:${photoTop + photoH + 34}px"><div class="label" style="font-size:18px">${label}</div>
       <div class="cta" style="margin-top:22px"><div class="pill">Free in-home estimate</div><div class="phone">${PHONE}</div></div></div>`
    : `<div style="position:absolute;left:64px;top:${top}px">${LOGO}</div>
       <div style="position:absolute;left:64px;right:64px;top:${photoH + 44}px"><div class="label">${label}</div>
       <h1 style="font-size:${ratio === "4x5" ? 82 : 72}px;margin-top:20px">${h1}</h1>
       <div class="cta" style="margin-top:${ratio === "4x5" ? 34 : 26}px"><div class="pill">Free in-home estimate</div><div class="phone">${PHONE}</div></div>${ratio === "4x5" ? `<div class="url" style="margin-top:26px">ramzefconstruction.com · Family-owned</div>` : ""}</div>`;
  return `<div class="ph" style="background:#141312"></div>${panels}${text}<div class="grain"></div>`;
}

// One big photo with a quote (review) or a statement.
function hero({ photo, pos = "center", label, h1, quote, who, sub, small }, ratio) {
  const tall = ratio === "9x16";
  const side = tall ? "left:60px;right:140px" : "left:64px;right:64px";
  const bottom = tall ? 430 : 64;
  const body = quote
    ? `<div>${STARS} <span class="who" style="margin-left:12px">Google review</span></div>
       <p class="quote" style="font-size:${(tall ? 78 : ratio === "4x5" ? 72 : 62) * (small ? 0.78 : 1)}px;margin-top:22px">&ldquo;${quote}&rdquo;</p>
       <div class="who" style="margin-top:22px">— ${who}</div>`
    : `<div class="label">${label}</div><h1 style="font-size:${tall ? 104 : ratio === "4x5" ? 96 : 84}px;margin-top:20px">${h1}</h1>${sub ? `<p style="font-size:${tall ? 30 : 26}px;line-height:1.45;color:rgba(247,244,239,.82);margin-top:22px;max-width:820px">${sub}</p>` : ""}`;
  return `<div class="ph" style="background-image:url(${img(photo)});background-position:${pos}"></div>
    <div class="shade-b"></div><div class="shade-t"></div>
    <div style="position:absolute;${side};top:${tall ? 250 : 64}px">${LOGO}</div>
    <div style="position:absolute;${side};bottom:${bottom}px">${body}
      <div class="cta" style="margin-top:${tall ? 44 : 36}px"><div class="pill">Free in-home estimate</div><div class="phone">${PHONE}</div></div>
      ${tall ? "" : `<div class="url" style="margin-top:18px">ramzefconstruction.com</div>`}
    </div><div class="grain"></div>`;
}

/* ---------- The ads (all facts confirmed; see business.md) ---------- */

const ADS = [
  {
    id: "ba-marble-bath",
    layout: beforeAfter,
    ratios: ["4x5", "1x1", "9x16"],
    before: "before-after/bath-marble-before.jpg",
    after: "before-after/bath-marble-after.jpg",
    label: "Bathroom remodel · Family crew from Canton, GA",
    h1: "Same bathroom.<br><em>Before &amp; after.</em>",
  },
  {
    id: "ba-studs-spa-bath",
    layout: beforeAfter,
    ratios: ["4x5", "9x16"],
    before: "before-after/spa-bath-room-before.jpg",
    after: "before-after/spa-bath-room-after.jpg",
    bLabel: "Stripped to the studs",
    aLabel: "Finished",
    label: "Full bathroom remodel · North Georgia",
    h1: "From bare studs<br><em>to this.</em>",
  },
  {
    id: "ba-studs-tub",
    layout: beforeAfter,
    ratios: ["4x5", "9x16"],
    before: "before-after/spa-bath-tub-before.jpg",
    after: "before-after/spa-bath-tub-after.jpg",
    bLabel: "Stripped to the studs",
    aLabel: "Finished",
    label: "Not a one-day insert · A real remodel",
    h1: "We don’t do inserts.<br><em>We do this.</em>",
  },
  {
    id: "ba-house-exterior",
    layout: beforeAfter,
    ratios: ["4x5", "1x1"],
    before: "exterior/before-house.jpg",
    after: "exterior/after-house.jpg",
    label: "Exterior paint &amp; garage doors · Georgia",
    h1: "Same house.<br><em>New look.</em>",
  },
  {
    id: "ba-1800s-restoration",
    layout: beforeAfter,
    ratios: ["4x5"],
    before: "restoration/during-old-wall-opened.jpg",
    after: "restoration/after-built-in-cabinets.jpg",
    bLabel: "Opened up",
    aLabel: "Restored",
    label: "Historic restoration · An 1800s home",
    h1: "Old bones,<br><em>brought back.</em>",
  },
  {
    id: "review-kitchen",
    layout: hero,
    ratios: ["4x5", "9x16", "1x1"],
    photo: "kitchens/walnut-waterfall-island.jpg",
    quote: "Our kitchen is absolutely beautiful.",
    who: "Melissa K. · Kitchen remodel",
  },
  {
    id: "review-no-bait",
    layout: hero,
    ratios: ["4x5", "9x16"],
    photo: "outdoor/composite-deck-steps.jpg",
    pos: "center 40%",
    quote: "Ramzef is honest and great to deal with. No bait and switch like so many others.",
    small: true,
    who: "Rob B. · 7 houses with us",
  },
  {
    id: "family-crew-basement",
    layout: hero,
    ratios: ["4x5", "9x16"],
    photo: "basements/sauna-red-lighting.jpg",
    label: "Basement finishing · Canton, GA",
    h1: "Built by a<br><em>family crew.</em>",
    sub: "Kitchens, bathrooms, basements and decks. We visit, listen, and give you a free, honest estimate.",
  },
];

/* ---------- Render ---------- */

const only = process.argv[2];
const made = [];
for (const ad of ADS.filter((a) => !only || a.id.startsWith(only))) {
  for (const ratio of ad.ratios) {
    const [W, H] = SIZES[ratio];
    const html = `<!doctype html><html><head><meta charset="utf-8"><style>${CSS(W, H)}</style></head><body>${ad.layout(ad, ratio)}</body></html>`;
    const file = path.join(TMP, `${ad.id}-${ratio}.html`);
    fs.writeFileSync(file, html);
    const png = path.join(TMP, `${ad.id}-${ratio}.png`);
    execFileSync(CHROME, [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--allow-file-access-from-files",
      "--force-device-scale-factor=1",
      `--window-size=${W},${H}`,
      "--virtual-time-budget=6000",
      `--screenshot=${png}`,
      pathToFileURL(file).href,
    ], { stdio: "ignore" });
    const jpg = path.join(OUT, `${ad.id}-${ratio}.jpg`);
    await sharp(png).resize(W, H).jpeg({ quality: 90, mozjpeg: true }).toFile(jpg);
    made.push(jpg);
    console.log(path.relative(ROOT, jpg));
  }
}

// Contact sheet of everything in out/ for a quick review.
const files = fs.readdirSync(OUT).filter((f) => f.endsWith(".jpg") && f !== "contact-sheet.jpg").sort();
const TW = 270;
const cells = await Promise.all(
  files.map(async (f) => {
    const buf = await sharp(path.join(OUT, f)).resize({ width: TW }).toBuffer();
    const { height } = await sharp(buf).metadata();
    return { buf, height };
  }),
);
const cols = 6;
const rowH = [];
cells.forEach((c, i) => {
  const r = Math.floor(i / cols);
  rowH[r] = Math.max(rowH[r] || 0, c.height);
});
const comps = cells.map((c, i) => {
  const r = Math.floor(i / cols);
  return { input: c.buf, left: (i % cols) * (TW + 12) + 12, top: rowH.slice(0, r).reduce((a, b) => a + b + 12, 12) };
});
await sharp({ create: { width: cols * (TW + 12) + 12, height: rowH.reduce((a, b) => a + b + 12, 12), channels: 3, background: "#2a2a2a" } })
  .composite(comps)
  .jpeg({ quality: 80 })
  .toFile(path.join(OUT, "contact-sheet.jpg"));
console.log(`contact sheet: ${files.length} ads`);
