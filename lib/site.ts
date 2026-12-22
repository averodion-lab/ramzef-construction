/* Everything about the business in one place: name, contact details, services,
   photos and videos. Pages read from here, so a phone number or a new photo
   only needs to change in this file. */

export const SITE = {
  name: "Ramzef Construction",
  short: "Ramzef",
  tagline: "Building homes, creating dreams.",
  url: "https://ramzefconstruction.com",
  phones: [
    { label: "(678) 525-1010", href: "tel:+16785251010" },
  ],
  email: "ramzefconstruction@gmail.com",
  area: "Atlanta Metropolitan Area, North Georgia, South Georgia and the Alabama lakes",
  areaShort: "Atlanta · North & South Georgia · Alabama lakes",
  /** Review count shown on the Google Business Profile (all 5 stars, checked
   *  2026-12-09). Update it when the count on Google changes; REVIEWS only
   *  holds the ones whose text we show. */
  googleReviewCount: 17,
  /** Google's "write a review" link for the business profile. The site's
   *  /review/ page forwards here, and the printed review card's QR code points
   *  at /review/, so if this link ever changes only this line needs updating. */
  reviewUrl: "https://g.page/r/CXF2lM0XjrctEBM/review",
  /** Official profiles. Shown as icons in the footer and on the contact page,
   *  and listed as sameAs in the business structured data. */
  social: [
    { name: "Facebook", href: "https://www.facebook.com/Ramzefconstructionllc" },
    { name: "Instagram", href: "https://www.instagram.com/ramzefconstruction/" },
    { name: "Google", href: "https://www.google.com/search?kgmid=/g/11z9tw8r2b&q=Ramzef+Construction+LLC" },
  ],
};

/** Home base and the towns on the Google Business Profile's service area
 *  (approved with the owner 2026-12-19). Used on /service-areas/ and in the
 *  business structured data. Only the town is public, never the street. */
export const BASE_TOWN = "Canton";
export const TOWNS: { name: string; county: string }[] = [
  { name: "Canton", county: "Cherokee County" },
  { name: "Woodstock", county: "Cherokee County" },
  { name: "Alpharetta", county: "Fulton County" },
  { name: "Roswell", county: "Fulton County" },
  { name: "Cumming", county: "Forsyth County" },
  { name: "Marietta", county: "Cobb County" },
  { name: "Kennesaw", county: "Cobb County" },
  { name: "Atlanta", county: "Fulton and DeKalb counties" },
  { name: "Blue Ridge", county: "Fannin County" },
];

export const NAV = [
  { href: "/services/", label: "Services" },
  { href: "/portfolio/", label: "Portfolio" },
  { href: "/about/", label: "About" },
  { href: "/blog/", label: "Blog" },
  { href: "/contact/", label: "Contact" },
];

export type Category = "restoration" | "kitchens" | "bathrooms" | "basements" | "outdoor" | "interiors" | "exterior";

export const CATEGORY_LABEL: Record<Category, string> = {
  restoration: "Historic Restoration",
  kitchens: "Kitchens",
  bathrooms: "Bathrooms",
  basements: "Basements",
  outdoor: "Decks & Outdoor",
  interiors: "Interiors",
  exterior: "Exteriors",
};

export type Photo = { src: string; alt: string; category: Category; wide?: boolean };

const p = (category: Category, file: string, alt: string, wide = false): Photo => ({
  src: `/images/${category}/${file}.jpg`,
  alt,
  category,
  wide,
});

/** Every project photo, newest favourites first within each room. */
export const PHOTOS: Photo[] = [
  p("restoration", "after-built-in-cabinets", "Restored 1800s home: white built-in cabinets, a yellow wall with blue-and-white plates and hardwood floors"),
  p("restoration", "during-old-wall-opened", "Restored 1800s home during the work: an old wall opened up to the original board siding"),
  p("restoration", "bath-pedestal-sink-shower", "Restored 1800s home: bathroom with a pedestal sink, subway-tile glass shower and basketweave floor"),
  p("restoration", "bath-marble-vanity-window", "Restored 1800s home: marble vanity under a tall window, with a basketweave tile floor"),
  p("restoration", "bath-shower-wainscoting", "Restored 1800s home: glass shower, wainscoting and framed prints over the toilet"),
  p("kitchens", "walnut-waterfall-island", "Walnut kitchen with a marble waterfall island"),
  p("kitchens", "white-kitchen-navy-island", "White shaker kitchen with a navy island and double wall ovens"),
  p("kitchens", "black-shaker-kitchen", "Black shaker cabinets with open shelves and a quartz counter"),
  p("kitchens", "white-kitchen-pendants", "Bright white kitchen with glass pendants"),
  p("kitchens", "white-kitchen-wall-ovens", "White shaker cabinets with double wall ovens, a black range hood and gray plank floors"),
  p("kitchens", "navy-farmhouse-sink-shelves", "Navy cabinets with brass pulls, a farmhouse sink, floating wood shelves and a white herringbone wall"),
  p("kitchens", "cherry-kitchen-island", "Cherry kitchen with a stone island and crystal pendants"),
  p("kitchens", "cherry-kitchen-gas-range", "Cherry kitchen with a gas range and hardwood floors"),
  p("bathrooms", "gold-fixture-shower", "Walk-in shower with marble tile and brushed gold fixtures"),
  p("bathrooms", "black-vanity-marble", "Black double vanity with a lit mirror and marble shower", true),
  p("bathrooms", "freestanding-tub-window", "Freestanding tub under a large window"),
  p("bathrooms", "soaking-tub-black-fixtures", "Soaking tub and glass shower with matte black fixtures"),
  p("bathrooms", "double-vanity-tile-shower", "Double vanity with a tiled shower and freestanding tub"),
  p("bathrooms", "marble-shower-wide", "Marble shower with gold fixtures and a white vanity", true),
  p("bathrooms", "walk-in-shower", "Curbless walk-in shower with large-format tile"),
  p("bathrooms", "black-fixture-vanity", "Double vanity with black fixtures and a tiled shower"),
  p("bathrooms", "walnut-vanity-lit-mirrors", "Walnut double vanity with lit mirrors beside a glass shower"),
  p("basements", "basement-kitchen-bar", "Finished basement with a kitchen bar and LED ceiling"),
  p("basements", "sauna-red-lighting", "Basement spa with an infrared sauna and glass doors", true),
  p("basements", "media-room-green-ceiling", "Dark media room with a lit tray ceiling"),
  p("outdoor", "screened-porch-deck", "Screened porch and deck with stairs to the yard"),
  p("outdoor", "deck-stairs-step-lights", "Composite stairs with step lights and black railings up to a second-story deck"),
  p("outdoor", "screened-porch-composite-steps", "Screened porch with composite steps, step lights and black railings"),
  p("outdoor", "composite-deck-steps", "Composite deck with wide steps and black railings"),
  p("outdoor", "composite-deck-benches", "Composite deck surface with built-in benches along the railing"),
  p("outdoor", "two-story-deck-framing", "Two-story deck being framed behind a house"),
  p("outdoor", "backyard-shed", "New backyard shed with board-and-batten siding"),
  p("interiors", "open-plan-living", "Open-plan living room and kitchen with recessed lighting"),
  p("interiors", "open-plan-kitchen-view", "Open living space with new flooring and a kitchen island", true),
  p("interiors", "vaulted-beam-dining", "Vaulted ceiling with wood beams over a bay-window dining room", true),
  p("exterior", "after-house", "Home exterior after a full repaint and new garage doors"),
  p("exterior", "before-house", "Home exterior before the renovation"),
];

export const photo = (category: Category, file: string) =>
  PHOTOS.find((x) => x.src === `/images/${category}/${file}.jpg`)!;

export type Video = {
  src: string;
  /** Search title for its watch page (/project-videos/<file name>/), under ~38 characters. */
  name: string;
  /** Date the clip was added to the site (yyyy-mm-dd), and its length in seconds (ffprobe). */
  date: string;
  seconds: number;
  poster: string;
  title: string;
  text: string;
  portrait?: boolean;
};

/** Each video has its own watch page, so it can show up in Google video results. */
export const videoSlug = (v: Pick<Video, "src">) => v.src.replace(/^\/videos\//, "").replace(/\.mp4$/, "");
export const videoUrl = (v: Pick<Video, "src">) => `/project-videos/${videoSlug(v)}/`;

export const VIDEOS: Video[] = [
  {
    src: "/videos/kitchen-modern-walkthrough.mp4",
    name: "Modern Kitchen Remodel Walkthrough",
    date: "2026-11-29",
    seconds: 23,
    poster: "/videos/kitchen-modern-walkthrough.jpg",
    title: "Modern kitchen",
    text: "Marble waterfall island and a lit floating ceiling.",
  },
  {
    src: "/videos/deck-night-walkthrough.mp4",
    name: "Covered Wraparound Deck at Night",
    date: "2026-11-29",
    seconds: 42,
    poster: "/videos/deck-night-walkthrough.jpg",
    title: "Covered deck",
    text: "A long wraparound deck with cable railing, lit for the evening.",
    portrait: true,
  },
  {
    src: "/videos/kitchen-cherry-walkthrough.mp4",
    name: "Cherry Kitchen Remodel Walkthrough",
    date: "2026-11-29",
    seconds: 21,
    poster: "/videos/kitchen-cherry-walkthrough.jpg",
    title: "Cherry kitchen",
    text: "A stone island, crystal pendants and hardwood throughout.",
    portrait: true,
  },
  {
    src: "/videos/kitchen-white-navy-walkthrough.mp4",
    name: "White and Navy Kitchen Remodel",
    date: "2026-11-29",
    seconds: 26,
    poster: "/videos/kitchen-white-navy-walkthrough.jpg",
    title: "White & navy kitchen",
    text: "White shaker cabinets, a navy island, marble backsplash and double wall ovens.",
    portrait: true,
  },
  {
    src: "/videos/kitchen-navy-farmhouse.mp4",
    name: "Navy Farmhouse Kitchen Remodel",
    date: "2026-11-29",
    seconds: 6,
    poster: "/videos/kitchen-navy-farmhouse.jpg",
    title: "Navy farmhouse kitchen",
    text: "Navy cabinets, a farmhouse sink, floating shelves and a herringbone wall.",
    portrait: true,
  },
  {
    src: "/videos/restoration-bath-shower.mp4",
    name: "1800s Home Restoration: Bathroom",
    date: "2026-11-29",
    seconds: 15,
    poster: "/videos/restoration-bath-shower.jpg",
    title: "1800s home: bathroom",
    text: "Subway-tile shower, pedestal sink and a black-and-white basketweave floor.",
    portrait: true,
  },
  {
    src: "/videos/restoration-bath-vanity.mp4",
    name: "1800s Home Restoration: Vanity",
    date: "2026-11-29",
    seconds: 11,
    poster: "/videos/restoration-bath-vanity.jpg",
    title: "1800s home: vanity & shower",
    text: "A marble vanity under a tall window, wainscoting and a glass shower.",
    portrait: true,
  },
  {
    src: "/videos/screened-porch-deck-walkthrough.mp4",
    name: "Screened Porch and Composite Deck",
    date: "2026-11-29",
    seconds: 16,
    poster: "/videos/screened-porch-deck-walkthrough.jpg",
    title: "Screened porch & deck",
    text: "Composite steps with step lights, a screened porch and black railings.",
    portrait: true,
  },
  {
    src: "/videos/basement-walkthrough.mp4",
    name: "Finished Basement Walkthrough",
    date: "2026-12-09",
    seconds: 34,
    poster: "/videos/basement-walkthrough.jpg",
    title: "Finished basement",
    text: "Down the stairs to a bar, a lounge with a gold chandelier and a dark green room.",
    portrait: true,
  },
  {
    src: "/videos/basement-black-bar.mp4",
    name: "Basement Bar with Black Cabinets",
    date: "2026-12-09",
    seconds: 21,
    poster: "/videos/basement-black-bar.jpg",
    title: "Basement bar",
    text: "Black cabinets, a waterfall counter, floating shelves and pendant lights.",
    portrait: true,
  },
  {
    src: "/videos/marble-bath-gold-shower.mp4",
    name: "Marble Bathroom with Gold Shower",
    date: "2026-12-09",
    seconds: 18,
    poster: "/videos/marble-bath-gold-shower.jpg",
    title: "Marble bathroom",
    text: "Marble-look tile floor to ceiling, a glass shower with gold fixtures and a freestanding tub.",
    portrait: true,
  },
  {
    src: "/videos/porch-under-deck.mp4",
    name: "Screened Porch Under a Deck",
    date: "2026-12-09",
    seconds: 32,
    poster: "/videos/porch-under-deck.jpg",
    title: "Porch under the deck",
    text: "A screened porch built under a second-story deck, with stairs down to the yard.",
    portrait: true,
  },
  {
    src: "/videos/open-floor-stairs.mp4",
    name: "Open Floor Plan and Stairs Remodel",
    date: "2026-12-09",
    seconds: 16,
    poster: "/videos/open-floor-stairs.jpg",
    title: "Open floor & stairs",
    text: "New plank floors through an open kitchen and living area, and refinished stairs.",
    portrait: true,
  },
];

/** Slides for the showreel: the four project videos. */
export const REEL: { title: string; kind: string; video?: string; poster?: string; image?: string }[] = [
  { kind: "Restoration", title: "1800s home: restored bathroom", video: "/videos/restoration-bath-shower.mp4", poster: "/videos/restoration-bath-shower.jpg" },
  { kind: "Kitchen", title: "Modern kitchen walkthrough", video: "/videos/kitchen-modern-walkthrough.mp4", poster: "/videos/kitchen-modern-walkthrough.jpg" },
  { kind: "Deck", title: "Covered deck at night", video: "/videos/deck-night-walkthrough.mp4", poster: "/videos/deck-night-walkthrough.jpg" },
  { kind: "Kitchen", title: "White & navy kitchen", video: "/videos/kitchen-white-navy-walkthrough.mp4", poster: "/videos/kitchen-white-navy-walkthrough.jpg" },
  { kind: "Restoration", title: "1800s home: vanity & shower", video: "/videos/restoration-bath-vanity.mp4", poster: "/videos/restoration-bath-vanity.jpg" },
  { kind: "Kitchen", title: "Navy farmhouse kitchen", video: "/videos/kitchen-navy-farmhouse.mp4", poster: "/videos/kitchen-navy-farmhouse.jpg" },
  { kind: "Deck", title: "Screened porch & deck", video: "/videos/screened-porch-deck-walkthrough.mp4", poster: "/videos/screened-porch-deck-walkthrough.jpg" },
  { kind: "Kitchen", title: "Cherry kitchen walkthrough", video: "/videos/kitchen-cherry-walkthrough.mp4", poster: "/videos/kitchen-cherry-walkthrough.jpg" },
  { kind: "Basement", title: "Finished basement walkthrough", video: "/videos/basement-walkthrough.mp4", poster: "/videos/basement-walkthrough.jpg" },
  { kind: "Bathroom", title: "Marble bathroom & gold shower", video: "/videos/marble-bath-gold-shower.mp4", poster: "/videos/marble-bath-gold-shower.jpg" },
  { kind: "Basement", title: "Black basement bar", video: "/videos/basement-black-bar.mp4", poster: "/videos/basement-black-bar.jpg" },
  { kind: "Interior", title: "Open floor & stairs", video: "/videos/open-floor-stairs.mp4", poster: "/videos/open-floor-stairs.jpg" },
  { kind: "Deck", title: "Screened porch under the deck", video: "/videos/porch-under-deck.mp4", poster: "/videos/porch-under-deck.jpg" },
];

export type Service = {
  /** URL slug: the page lives at /services/<slug>/ */
  slug: string;
  /** Which portfolio photos belong to this service. */
  category: Category;
  title: string;
  /** Search title (" | Ramzef Construction" is added): keep under ~37 characters. */
  seoTitle: string;
  /** Search description: about 150 characters. */
  seoDescription: string;
  /** Search phrases this page targets (meta keywords). */
  keywords: string[];
  /** Page headline: plain part, then the italic accent. */
  heading: [string, string];
  short: string;
  text: string;
  points: string[];
  image: Photo;
  /** Longer introduction on the service page (one string per paragraph). */
  intro: string[];
  /** "What's included" cards. */
  includes: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  /** Names of the Google reviews (in REVIEWS) to show on this page. */
  reviews: string[];
  /** Video files (in VIDEOS) to show on this page. */
  videos: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "kitchen-remodeling",
    keywords: ["kitchen remodeling Atlanta", "kitchen remodel Atlanta GA", "kitchen renovation Georgia", "custom kitchen cabinets Atlanta", "kitchen island installation", "quartz and granite countertops"],
    category: "kitchens",
    title: "Kitchen Remodeling",
    seoTitle: "Kitchen Remodeling in Atlanta, GA",
    seoDescription:
      "Kitchen remodeling in Atlanta and across Georgia: cabinets, islands, stone counters, backsplash, lighting and flooring. See our work. Free estimates.",
    heading: ["Kitchen remodeling", "in Atlanta, GA."],
    short: "Modern kitchens built around the way you cook.",
    text: "From layout to the last cabinet pull: custom cabinetry, stone counters and waterfall islands, lighting, flooring and finishes that add comfort and lasting value to your home.",
    points: ["Custom cabinetry and islands", "Quartz, marble and granite counters", "Lighting, backsplash and flooring"],
    image: photo("kitchens", "walnut-waterfall-island"),
    intro: [
      "The kitchen is where the day starts and where the family ends up every evening, so it has to work as well as it looks. We remodel kitchens across the Atlanta metro and the rest of Georgia, from a fresh set of cabinets and counters to a full gut and a brand-new layout.",
      "Our crew handles the whole job: demolition, framing and drywall, cabinets and islands, stone counters, backsplash tile, lighting and flooring. You deal with one team from the first visit to the final walkthrough, and we keep the rest of your home clean while we work.",
    ],
    includes: [
      { title: "Cabinets & islands", text: "Shaker, flat-panel or wood-tone cabinets, and islands with seating, storage or a waterfall edge." },
      { title: "Counters & backsplash", text: "Quartz, marble and granite counters with tile backsplashes, from classic subway to statement stone." },
      { title: "Layout changes", text: "Opening walls, moving the island or reworking the flow between kitchen, dining and living room." },
      { title: "Lighting", text: "Recessed lights, pendants over the island and under-cabinet lighting that makes the room glow." },
      { title: "Flooring", text: "Hardwood and plank floors that run through the kitchen and into the rooms around it." },
      { title: "Finishing touches", text: "Range hoods, hardware, open shelving and trim, installed and lined up right." },
    ],
    faq: [
      { q: "Do you do full kitchen remodels or smaller updates?", a: "Both. We take on everything from new counters, backsplash and hardware to a complete remodel with new cabinets, a new layout and new floors." },
      { q: "Can you open up a wall between the kitchen and living room?", a: "Often, yes. We'll look at the wall during your free estimate, explain what's involved and give you an honest price before any work starts." },
      { q: "Will my house be livable during the remodel?", a: "We keep the work area contained and clean up as we go, and our clients mention it in their reviews. We'll talk through the schedule with you so you can plan around it." },
    ],
    reviews: ["Melissa K.", "Sir Roger", "Kayla S."],
    videos: [
      "/videos/kitchen-modern-walkthrough.mp4",
      "/videos/kitchen-white-navy-walkthrough.mp4",
      "/videos/kitchen-cherry-walkthrough.mp4",
      "/videos/kitchen-navy-farmhouse.mp4",
    ],
  },
  {
    slug: "bathroom-remodeling",
    keywords: ["bathroom remodeling Atlanta", "bathroom remodel Atlanta GA", "walk-in shower installation", "tub to shower conversion", "master bathroom renovation Georgia", "bathroom tile contractor"],
    category: "bathrooms",
    title: "Bathroom Remodeling",
    seoTitle: "Bathroom Remodeling in Atlanta, GA",
    seoDescription:
      "Bathroom remodeling in Atlanta and Georgia: walk-in showers, freestanding tubs, vanities and tile. See real before and after photos. Free estimates.",
    heading: ["Bathroom remodeling", "in Atlanta, GA."],
    short: "Relaxing bathrooms designed for comfort.",
    text: "Modern upgrades or a complete renovation: walk-in showers, freestanding tubs, double vanities and tile work, handled with precision and care from demolition to the final fixture.",
    points: ["Walk-in and curbless showers", "Freestanding tubs and double vanities", "Tile, glass and fixtures"],
    image: photo("bathrooms", "gold-fixture-shower"),
    intro: [
      "A bathroom remodel is all about the details: tile lines that meet, glass that fits, fixtures that sit straight. We remodel primary bathrooms, hall baths and powder rooms across the Atlanta metro and Georgia, and we sweat every one of those details.",
      "Many of our bathroom projects start with an old corner tub, a dated vanity and worn tile. We take them down to the studs and build them back with walk-in showers, freestanding soaking tubs, double vanities with stone tops, and tile from floor to ceiling. Drag through the before and afters below to see the difference.",
    ],
    includes: [
      { title: "Walk-in showers", text: "Tiled walk-in and curbless showers with niches, benches, glass panels and rain heads." },
      { title: "Tubs", text: "Old built-in and corner tubs replaced with freestanding soaking tubs or a bigger shower." },
      { title: "Vanities & counters", text: "Single and double vanities with quartz or marble tops, lit mirrors and new faucets." },
      { title: "Tile work", text: "Large-format, marble-look, subway and mosaic tile on floors, walls and shower pans." },
      { title: "Fixtures & hardware", text: "Brushed gold, matte black or chrome fixtures, installed level and leak-free." },
      { title: "Lighting & finishes", text: "Sconces, recessed lighting, paint and trim to finish the room." },
    ],
    faq: [
      { q: "Can you turn my tub into a walk-in shower?", a: "Yes, it's one of our most common bathroom projects. We'll look at the space during your free estimate and walk you through the options." },
      { q: "Do you remodel small bathrooms and powder rooms too?", a: "Yes. We remodel bathrooms of every size, from powder rooms to large primary baths." },
      { q: "Can I see bathrooms you've already done?", a: "Yes: the photos and before and after sliders on this page are real bathrooms we remodeled. There are more in our portfolio." },
    ],
    reviews: ["Craig G.", "Tammy J.", "Shana V."],
    videos: ["/videos/marble-bath-gold-shower.mp4"],
  },
  {
    slug: "basement-finishing",
    keywords: ["basement finishing Atlanta", "basement remodel Atlanta GA", "finished basement Georgia", "basement bar", "home sauna installation", "basement media room"],
    category: "basements",
    title: "Basement Finishing",
    seoTitle: "Basement Finishing in Atlanta, GA",
    seoDescription:
      "Basement finishing in Atlanta and Georgia: bars, media rooms, home spas with saunas, gyms and guest space. Framing to finish. Free estimates.",
    heading: ["Basement finishing", "in Atlanta, GA."],
    short: "Turn the basement into real living space.",
    text: "A bar and kitchenette, a media room, a home spa with a sauna: we finish basements into rooms your family will actually use, with framing, lighting and finishes done right.",
    points: ["Bars, kitchenettes and media rooms", "Saunas and home gyms", "Framing, drywall, lighting and floors"],
    image: photo("basements", "basement-kitchen-bar"),
    intro: [
      "An unfinished basement is the biggest untapped space in most Georgia homes. We turn basements into rooms people actually want to spend time in: a bar with a kitchenette, a dark media room, a guest suite or a home spa with an infrared sauna.",
      "We handle every stage: framing, drywall, electrical and lighting, flooring, trim and paint, and the details that set the mood, like LED tray ceilings and statement wall lights. One crew, from the first stud to the last coat of paint.",
    ],
    includes: [
      { title: "Bars & kitchenettes", text: "Cabinets, counters and a place to entertain without going upstairs." },
      { title: "Media & game rooms", text: "Dark walls, lit tray ceilings and space for the big screen." },
      { title: "Home spas & gyms", text: "Room for a sauna, a workout space and glass doors to close it off." },
      { title: "Guest space", text: "Extra bedrooms and living space for family and visitors." },
      { title: "Framing & drywall", text: "New walls, ceilings and closets, framed and finished properly." },
      { title: "Lighting & floors", text: "LED and recessed lighting, wall lights and durable plank flooring." },
    ],
    faq: [
      { q: "What can my basement be turned into?", a: "Almost anything that fits the space: a living room, a bar, a media room, a gym, a spa with a sauna or guest rooms. We'll talk it through during your free estimate." },
      { q: "Do you handle the whole basement, start to finish?", a: "Yes. Our crew does the framing, drywall, lighting, flooring, trim and paint, so you deal with one team the whole way." },
      { q: "Can I see basements you've finished?", a: "Yes: the photos on this page are real basements we finished, including a home spa with an infrared sauna." },
    ],
    reviews: ["Marco L.", "Rich B.", "Kayla S."],
    videos: ["/videos/basement-walkthrough.mp4", "/videos/basement-black-bar.mp4"],
  },
  {
    slug: "deck-building",
    keywords: ["deck builder Atlanta", "deck building Atlanta GA", "composite deck installation", "screened porch builder Georgia", "deck stairs and railings", "two-story deck"],
    category: "outdoor",
    title: "Deck Building",
    seoTitle: "Deck Builder in Atlanta, GA",
    seoDescription:
      "Custom decks in Atlanta and Georgia: composite and wood decks, stairs with step lights, railings, two-story decks and screened porches. Free estimates.",
    heading: ["Decks & porches", "in Atlanta, GA."],
    short: "Custom decks for your outdoor space.",
    text: "High-grade timber and composite decks, screened porches and stairs, sized to your yard and finished to match your home's exterior.",
    points: ["Timber and composite materials", "Screened porches and railings", "Any size, style and finish"],
    image: photo("outdoor", "composite-deck-steps"),
    intro: [
      "A good deck turns the back yard into another room of the house. We build decks and screened porches across the Atlanta metro and Georgia, from a simple set of wide steps to two-story decks with stairs down to the yard.",
      "We work in pressure-treated wood and low-maintenance composite, with black metal or cable railings and step lights for the evenings. Every deck is sized to your yard and finished to match your home.",
    ],
    includes: [
      { title: "Composite decks", text: "Low-maintenance composite boards in wood tones that don't need staining." },
      { title: "Wood decks", text: "Pressure-treated decks framed solid, with posts, beams and joists built to last." },
      { title: "Stairs & step lights", text: "Wide and curved stairs, with built-in step lights for safe evenings." },
      { title: "Railings", text: "Black metal balusters, cable railing or classic wood, matched to your home." },
      { title: "Two-story decks", text: "Upper and lower decks with stairs connecting them to the yard." },
      { title: "Screened porches", text: "Covered, screened outdoor rooms with a door, lighting and a ceiling fan." },
    ],
    faq: [
      { q: "Do you build composite decks or wood decks?", a: "Both. Composite needs less upkeep; wood costs less up front. We'll explain the difference during your free estimate and help you choose." },
      { q: "Can you add stairs, railings or lights to my existing deck?", a: "Often, yes. We'll take a look at your deck first and tell you honestly what makes sense." },
      { q: "Do you build screened porches?", a: "Yes: you can see one of our screened porches with composite steps and step lights on this page." },
    ],
    reviews: ["Rob B.", "Marco L.", "Brennen H."],
    videos: ["/videos/screened-porch-deck-walkthrough.mp4", "/videos/deck-night-walkthrough.mp4", "/videos/porch-under-deck.mp4"],
  },
  {
    slug: "interior-remodeling",
    keywords: ["interior remodeling Atlanta", "open floor plan renovation", "vaulted ceiling remodel", "flooring installation Atlanta", "built-in shelves contractor", "interior painting Georgia"],
    category: "interiors",
    title: "Interior Remodeling",
    seoTitle: "Interior Remodeling in Atlanta, GA",
    seoDescription:
      "Interior remodeling in Atlanta and Georgia: open floor plans, ceilings, flooring, tile, painting, drywall, built-ins and closets. Free estimates.",
    heading: ["Interior remodeling", "in Atlanta, GA."],
    short: "Open floor plans, ceilings and stairs.",
    text: "Opening walls, raising and beaming ceilings, new flooring, stair upgrades and fireplaces: we reshape the rooms you live in every day.",
    points: ["Open floor plans and vaulted ceilings", "Stair upgrades and fireplaces", "Flooring, trim and paint"],
    image: photo("interiors", "vaulted-beam-dining"),
    intro: [
      "Sometimes the house is fine and the rooms just don't work. We reshape interiors across the Atlanta metro and Georgia: opening up closed-off rooms, raising and beaming ceilings, and running new floors through the whole level.",
      "We also do the jobs that make a house feel finished: built-in shelves and TV walls, closets, painting inside and out, drywall and trim. Many of our clients have called us back for project after project over ten years and more.",
    ],
    includes: [
      { title: "Open floor plans", text: "Opening walls between kitchen, dining and living for light and flow." },
      { title: "Ceilings", text: "Vaulted ceilings, wood beams and tray ceilings with lighting." },
      { title: "Flooring & tile", text: "Hardwood, plank and tile floors, installed and repaired." },
      { title: "Built-ins & closets", text: "Built-in shelves, TV walls, bookcases and custom closets." },
      { title: "Painting & drywall", text: "Interior painting, drywall repair and new walls, framing to finish." },
      { title: "Trim & stairs", text: "Baseboards, crown molding and stair upgrades." },
    ],
    faq: [
      { q: "Do you take on smaller jobs like painting or built-ins?", a: "Yes. Along with full remodels, we do painting, flooring, built-in shelves, closets and drywall. Many clients start small and call us back for more." },
      { q: "Can you open up my floor plan?", a: "In many homes, yes. We'll look at the walls during your free estimate and explain what's possible and what it involves." },
      { q: "Do you install flooring through the whole house?", a: "Yes, we install hardwood, plank and tile flooring room by room or across a whole level." },
    ],
    reviews: ["Melanie A.", "Craig G.", "Lara M."],
    videos: ["/videos/open-floor-stairs.mp4"],
  },
  {
    slug: "exterior-remodeling",
    keywords: ["exterior remodeling Atlanta", "exterior painting Atlanta GA", "siding and trim repair Georgia", "garage door replacement", "shed builder Atlanta", "home additions Georgia"],
    category: "exterior",
    title: "Exteriors & Additions",
    seoTitle: "Exterior Remodeling in Atlanta, GA",
    seoDescription:
      "Exterior remodeling in Atlanta and Georgia: exterior painting, siding, trim, garage doors, sheds and outbuildings. See our before and after. Free estimates.",
    heading: ["Exteriors & additions", "in Atlanta, GA."],
    short: "Curb appeal, sheds and outdoor buildings.",
    text: "Exterior repaints, garage doors, siding and new outbuildings that change how your home looks from the street.",
    points: ["Exterior paint and siding", "Garage doors and trim", "Sheds and outbuildings"],
    image: photo("exterior", "after-house"),
    intro: [
      "The outside of the house is the first thing everyone sees. We give Georgia homes a new face with exterior painting, siding and trim repairs, and new garage doors, and we build sheds and outbuildings for extra space.",
      "Drag the slider below to see one of our exterior projects before and after: a full repaint, new garage doors and fresh trim on a two-story home.",
    ],
    includes: [
      { title: "Exterior painting", text: "Full repaints of siding, trim and doors, prepped properly first." },
      { title: "Siding & trim", text: "Repairing and replacing damaged siding, fascia and trim." },
      { title: "Garage doors", text: "New garage doors that change the look of the whole front of the house." },
      { title: "Sheds & outbuildings", text: "New sheds with board-and-batten siding, built on a solid base." },
    ],
    faq: [
      { q: "Do you paint the outside of houses?", a: "Yes, we paint exteriors as well as interiors, including siding, trim and doors." },
      { q: "Can you build a shed or outbuilding?", a: "Yes, you can see one of our sheds in the portfolio. We'll talk about size, style and placement during your free estimate." },
    ],
    reviews: ["Sir Roger", "Rob B.", "Tammy J."],
    videos: [],
  },
  {
    slug: "historic-restoration",
    keywords: ["historic home restoration Georgia", "old house renovation Atlanta", "historic restoration contractor", "1800s home restoration", "period bathroom remodel", "historic home repair"],
    category: "restoration",
    title: "Historic Restoration",
    seoTitle: "Historic Home Restoration in Georgia",
    seoDescription:
      "Historic home restoration in Georgia: older houses repaired and remodeled with care, with built-ins, trim and bathrooms. See our late-1800s home.",
    heading: ["Historic home", "restoration."],
    short: "Older homes brought back with care.",
    text: "Older homes need a careful hand: we open up old walls, repair what can be saved and rebuild with custom built-ins, trim and bathrooms that suit the house.",
    points: ["Careful demolition and repair", "Custom built-ins and trim", "Bathrooms that suit the house"],
    image: photo("restoration", "after-built-in-cabinets"),
    intro: [
      "Restoring an older home is slow, careful work. Behind the walls you find original boards, old framing and a hundred years of repairs, and every decision has to respect the house. Our biggest restoration so far is a home built in the late 1800s.",
      "We opened up the old walls down to the original boards, then rebuilt with custom built-in cabinets, wainscoting and trim, and bathrooms finished the way the house deserves: subway tile, marble vanities, glass showers and classic black-and-white basketweave floors.",
    ],
    includes: [
      { title: "Careful demolition", text: "Opening walls without damaging what's worth keeping." },
      { title: "Custom built-ins", text: "Cabinets and storage built to fit old rooms and odd corners." },
      { title: "Trim & wainscoting", text: "Wainscoting, molding and trim in keeping with the era of the house." },
      { title: "Period bathrooms", text: "Subway tile, marble, pedestal sinks and basketweave floors." },
    ],
    faq: [
      { q: "Do you work on old and historic houses?", a: "Yes. Our biggest restoration so far is a home built in the late 1800s; you can see it on this page and in our portfolio." },
      { q: "Can you keep the character of my older home?", a: "That's the goal. We repair what can be saved and build new work, like trim, built-ins and bathrooms, to suit the house." },
    ],
    reviews: ["Rich B.", "Jessica S.", "Alesha H."],
    videos: ["/videos/restoration-bath-shower.mp4", "/videos/restoration-bath-vanity.mp4"],
  },
];

export const serviceUrl = (s: Pick<Service, "slug">) => `/services/${s.slug}/`;

/* Real Google reviews (copied from the business's Google profile, November
   2026). Names are shortened to first name + last initial. Reviews that Google
   cut off with "More" end at their last full sentence. */
export type Review = { quote: string; name: string; tag?: string };

export const REVIEWS: Review[] = [
  {
    name: "Marco L.",
    quote:
      "Emmanuel and his crew at Ramzef Construction have done numerous jobs for me, and I have nothing but positive things to say. They're always on time, respectful, and great to work with. They get the job done right, finish on time, and always clean up after themselves. Great people and great work.",
  },
  {
    name: "Craig G.",
    tag: "Customer for 15 years",
    quote:
      "We have been using the services of Ramzef Construction for 15 years. They have done everything from painting, to building pantry shelves, flooring including tile and wood, and completely upgraded our walk-in shower and bathroom.",
  },
  {
    name: "Melissa K.",
    tag: "Kitchen remodel",
    quote:
      "We had our kitchen remodeled by Ramzef Construction this past December and they did a fantastic job! Our kitchen is absolutely beautiful. They were very respectful of our home and took great care to contain the construction.",
  },
  {
    name: "Rich B.",
    quote:
      "The team at Ramzef Construction has completed multiple projects for my family. Emmanuel and his crew are thoughtful and extremely talented craftsmen. They remain flexible throughout the process, which consistently leads to great outcomes.",
  },
  {
    name: "Sir Roger",
    tag: "Customer for 10+ years",
    quote:
      "My family and I have been using Ramzef for over 10 years and have been completely satisfied every time. They have done everything from painting the outside and inside of my house, remodeling our closets to completely remodeling our kitchen and countertops. Absolute craftsmanship.",
  },
  {
    name: "Rob B.",
    tag: "7 houses",
    quote:
      "Manuel and his team have done jobs at 7 different houses for me. From building out book cases, closets, flooring, framing, painting, exterior decking and too much to list. Ramzef is honest and great to deal with. No bait and switch like so many others.",
  },
  {
    name: "Melanie A.",
    tag: "Built-ins & painting",
    quote:
      "Manny's crew was so great! We had them frame out our TV and add built-in shelves! Their estimate was affordable, their work was custom, and our living room looks amazing! They also painted our entire downstairs and it looks so good!",
  },
  {
    name: "Tammy J.",
    quote:
      "Ramzef Construction has been our go-to for multiple projects, and they never disappoint. They're always courteous, prompt, and pay incredible attention to detail. From start to finish, the quality of their work speaks for itself.",
  },
  {
    name: "Ani R.",
    quote:
      "I had a really good experience with Ramzef Construction. They were very easy to work with and always kept me in the loop about what was going on.",
  },
  {
    name: "Kayla S.",
    quote:
      "Ramzef Construction does amazing work! They're reliable, professional, and really pay attention to detail. You can tell they take pride in what they do and make sure everything turns out exactly how you want it.",
  },
  {
    name: "Jessica S.",
    quote:
      "I really like the people behind this company, especially the owners. They are very hardworking people and determined to exceed their clients' expectations! I love how beautiful the renovations turned out!",
  },
  {
    name: "Lara M.",
    tag: "Customer for 14 years",
    quote: "I have used Manny and his team for 14 years! Just exceptional work and very reliable. I would highly recommend them!",
  },
  {
    name: "Brennen H.",
    tag: "Customer for 10+ years",
    quote: "These guys are great. Exceptional craftsmanship. Would trust them for any project. Have used them for over 10 years and they always do a great job!",
  },
  {
    name: "Alesha H.",
    quote:
      "We can't say enough wonderful things about Ramzef! They are dependable, professional, honest, and take great pride in their work.",
  },
  {
    name: "Shana V.",
    quote: "These guys were amazing! Their work is flawless and reasonably priced. I appreciate their reliability and professionalism.",
  },
];

/* Questions people ask before hiring. Answers only state what the business has
   told us or what its reviews say. */
export const FAQ: { q: string; a: string }[] = [
  {
    q: "Do you give free estimates?",
    a: "Yes. We visit your home, listen to what you want, and give you a free, honest estimate before any work starts.",
  },
  {
    q: "Where do you work?",
    a: "Across the Atlanta metropolitan area, North Georgia and South Georgia, plus lake homes in Alabama. Not sure if you're in range? Just call and ask.",
  },
  {
    q: "What kind of projects do you take on?",
    a: "Kitchens, bathrooms, basements, decks and screened porches, plus interior work like flooring, tile, painting, closets, built-in shelves, framing and drywall. Big remodel or a small repair, we're happy to look.",
  },
  {
    q: "Will you keep my home clean while you work?",
    a: "Yes. Our clients often mention it in their reviews: we contain the work area, respect your home, and clean up after ourselves every time.",
  },
  {
    q: "How do I get started?",
    a: "Call (678) 525-1010 or send the form on our contact page. We'll set up a visit at a time that works for you.",
  },
];

