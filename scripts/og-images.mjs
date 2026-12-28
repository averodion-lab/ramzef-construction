// Makes the 1200 × 630 link-preview images in public/og/ (what shows when the
// site is shared in a text message, on Facebook, LinkedIn or Google). Each is
// a real project photo with a dark gradient, the logo name and a page line.
// Run by hand after changing them: node scripts/og-images.mjs
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..", "public");
const W = 1200;
const H = 630;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const PAGES = [
  ["home", "images/kitchens/walnut-waterfall-island.jpg", "Home Remodeling in Atlanta, GA", "Kitchens · Bathrooms · Basements · Decks"],
  ["services", "images/kitchens/white-kitchen-navy-island.jpg", "Remodeling Services", "Kitchens, bathrooms, basements, decks and more"],
  ["portfolio", "images/bathrooms/black-vanity-marble.jpg", "Our Projects", "Real homes we remodeled across Georgia"],
  ["about", "images/interiors/vaulted-beam-dining.jpg", "A Family Business", "Building homes, creating dreams"],
  ["contact", "images/kitchens/cherry-kitchen-island.jpg", "Get a Free Estimate", "Call (678) 525-1010"],
  ["service-areas", "images/outdoor/deck-stairs-step-lights.jpg", "Remodeling Near Canton, GA", "Cherokee, Cobb, Fulton and Forsyth counties"],
  // One per service page (/services/<slug>/), named service-<slug>.
  ["service-kitchen-remodeling", "images/kitchens/walnut-waterfall-island.jpg", "Kitchen Remodeling", "Cabinets, islands, stone counters and lighting"],
  ["service-bathroom-remodeling", "images/bathrooms/gold-fixture-shower.jpg", "Bathroom Remodeling", "Walk-in showers, tubs, vanities and tile"],
  ["service-basement-finishing", "images/basements/basement-kitchen-bar.jpg", "Basement Finishing", "Bars, media rooms, saunas and guest space"],
  ["service-deck-building", "images/outdoor/composite-deck-steps.jpg", "Decks & Porches", "Composite decks, stairs and screened porches"],
  ["service-interior-remodeling", "images/interiors/vaulted-beam-dining.jpg", "Interior Remodeling", "Open plans, ceilings, floors and built-ins"],
  ["service-exterior-remodeling", "images/exterior/after-house.jpg", "Exteriors & Additions", "Exterior paint, siding, garage doors and sheds"],
  ["service-historic-restoration", "images/restoration/after-built-in-cabinets.jpg", "Historic Restoration", "Older homes brought back with care"],
  // Blog index and one per post (/blog/<slug>/), named blog-<slug>.
  ["blog", "images/interiors/open-plan-living.jpg", "Remodeling Blog", "Advice for Georgia homeowners"],
  ["blog-how-historic-restoration-adds-value", "images/restoration/after-built-in-cabinets.jpg", "Restoration Adds Value", "Keep the character, fix what's hidden"],
  ["blog-how-a-deck-adds-value", "images/outdoor/deck-stairs-step-lights.jpg", "How a Deck Adds Value", "More living space, built for Georgia weather"],
  ["blog-bathroom-remodel-ideas-that-add-value", "images/before-after/spa-bath-room-after.jpg", "Bathroom Ideas That Add Value", "Walk-in showers, vanities, light and tile"],
  ["blog-how-much-does-a-remodel-cost", "images/kitchens/white-kitchen-wall-ovens.jpg", "What Sets the Cost of a Remodel", "Kitchens, baths, basements and decks"],
  ["blog-how-long-does-a-remodel-take", "images/interiors/open-plan-kitchen-view.jpg", "How Long a Remodel Takes", "Step by step, from choices to final inspection"],
  ["blog-kitchen-remodel-ideas-guide", "images/kitchens/walnut-waterfall-island.jpg", "Kitchen Remodel Ideas", "Layout, island, cabinets, counters, lighting"],
  ["blog-bathroom-remodel-cost-georgia", "images/bathrooms/black-vanity-marble.jpg", "Bathroom Remodel Cost", "What it costs in Atlanta and Georgia"],
  ["blog-kitchen-remodel-cost-georgia", "images/kitchens/white-kitchen-pendants.jpg", "Kitchen Remodel Cost", "What it costs in Atlanta and Georgia"],
  ["blog-walk-in-shower-ideas", "images/bathrooms/walk-in-shower.jpg", "Walk-In Shower Ideas", "Benches, no-door designs and sizes"],
  ["blog-planning-a-remodel-checklist", "images/kitchens/white-kitchen-navy-island.jpg", "Planning a Remodel?", "8 things to decide before your estimate"],
];

for (const [name, src, title, line] of PAGES) {
  const overlay = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stop-color="#111" stop-opacity="0.92"/>
      <stop offset="0.55" stop-color="#111" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#111" stop-opacity="0.05"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect x="72" y="96" width="64" height="5" fill="#e53935"/>
  <text x="72" y="168" font-family="Helvetica, Arial, sans-serif" font-size="30" font-weight="700" letter-spacing="9" fill="#d8c2a4">RAMZEF</text>
  <text x="72" y="200" font-family="Helvetica, Arial, sans-serif" font-size="15" font-weight="700" letter-spacing="7" fill="#e53935">CONSTRUCTION</text>
  <text x="72" y="356" font-family="Georgia, 'Times New Roman', serif" font-size="66" fill="#f7f4ef">${esc(title)}</text>
  <text x="72" y="414" font-family="Helvetica, Arial, sans-serif" font-size="28" fill="#f7f4ef" fill-opacity="0.82">${esc(line)}</text>
  <text x="72" y="546" font-family="Helvetica, Arial, sans-serif" font-size="22" letter-spacing="3" fill="#f7f4ef" fill-opacity="0.65">FAMILY-OWNED · ATLANTA · NORTH &amp; SOUTH GEORGIA</text>
</svg>`);
  await sharp(path.join(ROOT, src))
    .rotate()
    .resize(W, H, { fit: "cover", position: "attention" })
    .composite([{ input: overlay }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(ROOT, "og", `${name}.jpg`));
  console.log("og/" + name + ".jpg");
}
