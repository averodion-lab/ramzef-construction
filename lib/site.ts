/* Everything about the business in one place: name, contact details, services,
   photos and videos. Pages read from here, so a phone number or a new photo
   only needs to change in this file. */

export const SITE = {
  name: "Ramzef Construction",
  short: "Ramzef",
  tagline: "Building homes, creating dreams.",
  url: "https://ramzefconstructionllc.com",
  phones: [
    { label: "(678) 736-0315", href: "tel:+16787360315" },
    { label: "(678) 525-1010", href: "tel:+16785251010" },
  ],
  email: "ramzefconstruction@gmail.com",
  area: "Atlanta Metropolitan Area, North Georgia and South Georgia",
  areaShort: "Atlanta · North Georgia · South Georgia",
};

export const NAV = [
  { href: "/services/", label: "Services" },
  { href: "/portfolio/", label: "Portfolio" },
  { href: "/about/", label: "About" },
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

export type Video = { src: string; poster: string; title: string; text: string; portrait?: boolean };

export const VIDEOS: Video[] = [
  {
    src: "/videos/kitchen-modern-walkthrough.mp4",
    poster: "/videos/kitchen-modern-walkthrough.jpg",
    title: "Modern kitchen",
    text: "Marble waterfall island and a lit floating ceiling.",
  },
  {
    src: "/videos/deck-night-walkthrough.mp4",
    poster: "/videos/deck-night-walkthrough.jpg",
    title: "Covered deck",
    text: "A long wraparound deck with cable railing, lit for the evening.",
    portrait: true,
  },
  {
    src: "/videos/kitchen-cherry-walkthrough.mp4",
    poster: "/videos/kitchen-cherry-walkthrough.jpg",
    title: "Cherry kitchen",
    text: "A stone island, crystal pendants and hardwood throughout.",
    portrait: true,
  },
  {
    src: "/videos/kitchen-white-navy-walkthrough.mp4",
    poster: "/videos/kitchen-white-navy-walkthrough.jpg",
    title: "White & navy kitchen",
    text: "White shaker cabinets, a navy island, marble backsplash and double wall ovens.",
    portrait: true,
  },
  {
    src: "/videos/kitchen-navy-farmhouse.mp4",
    poster: "/videos/kitchen-navy-farmhouse.jpg",
    title: "Navy farmhouse kitchen",
    text: "Navy cabinets, a farmhouse sink, floating shelves and a herringbone wall.",
    portrait: true,
  },
  {
    src: "/videos/restoration-bath-shower.mp4",
    poster: "/videos/restoration-bath-shower.jpg",
    title: "1800s home: bathroom",
    text: "Subway-tile shower, pedestal sink and a black-and-white basketweave floor.",
    portrait: true,
  },
  {
    src: "/videos/restoration-bath-vanity.mp4",
    poster: "/videos/restoration-bath-vanity.jpg",
    title: "1800s home: vanity & shower",
    text: "A marble vanity under a tall window, wainscoting and a glass shower.",
    portrait: true,
  },
  {
    src: "/videos/screened-porch-deck-walkthrough.mp4",
    poster: "/videos/screened-porch-deck-walkthrough.jpg",
    title: "Screened porch & deck",
    text: "Composite steps with step lights, a screened porch and black railings.",
    portrait: true,
  },
  {
    src: "/videos/vaulted-ceiling-chandelier.mp4",
    poster: "/videos/vaulted-ceiling-chandelier.jpg",
    title: "Vaulted dining room",
    text: "A raised ceiling and a bay of new windows.",
  },
];

/** Slides for the showreel: the four project videos. */
export const REEL: { title: string; kind: string; video?: string; poster?: string; image?: string }[] = [
  { kind: "Restoration", title: "1800s home: restored bathroom", video: "/videos/restoration-bath-shower.mp4", poster: "/videos/restoration-bath-shower.jpg" },
  { kind: "Kitchen", title: "Modern kitchen walkthrough", video: "/videos/kitchen-modern-walkthrough.mp4", poster: "/videos/kitchen-modern-walkthrough.jpg" },
  { kind: "Deck", title: "Covered deck at night", video: "/videos/deck-night-walkthrough.mp4", poster: "/videos/deck-night-walkthrough.jpg" },
  { kind: "Kitchen", title: "White & navy kitchen", video: "/videos/kitchen-white-navy-walkthrough.mp4", poster: "/videos/kitchen-white-navy-walkthrough.jpg" },
  { kind: "Restoration", title: "1800s home: vanity & shower", video: "/videos/restoration-bath-vanity.mp4", poster: "/videos/restoration-bath-vanity.jpg" },
  { kind: "Interior", title: "Vaulted dining room", video: "/videos/vaulted-ceiling-chandelier.mp4", poster: "/videos/vaulted-ceiling-chandelier.jpg" },
  { kind: "Kitchen", title: "Navy farmhouse kitchen", video: "/videos/kitchen-navy-farmhouse.mp4", poster: "/videos/kitchen-navy-farmhouse.jpg" },
  { kind: "Deck", title: "Screened porch & deck", video: "/videos/screened-porch-deck-walkthrough.mp4", poster: "/videos/screened-porch-deck-walkthrough.jpg" },
  { kind: "Kitchen", title: "Cherry kitchen walkthrough", video: "/videos/kitchen-cherry-walkthrough.mp4", poster: "/videos/kitchen-cherry-walkthrough.jpg" },
];

export type Service = {
  slug: string;
  title: string;
  short: string;
  text: string;
  points: string[];
  image: Photo;
};

export const SERVICES: Service[] = [
  {
    slug: "kitchens",
    title: "Kitchen Remodeling",
    short: "Modern kitchens built around the way you cook.",
    text: "From layout to the last cabinet pull: custom cabinetry, stone counters and waterfall islands, lighting, flooring and finishes that add comfort and lasting value to your home.",
    points: ["Custom cabinetry and islands", "Quartz, marble and granite counters", "Lighting, backsplash and flooring"],
    image: photo("kitchens", "walnut-waterfall-island"),
  },
  {
    slug: "bathrooms",
    title: "Bathroom Renovation",
    short: "Relaxing bathrooms designed for comfort.",
    text: "Modern upgrades or a complete renovation: walk-in showers, freestanding tubs, double vanities and tile work, handled with precision and care from demolition to the final fixture.",
    points: ["Walk-in and curbless showers", "Freestanding tubs and double vanities", "Tile, glass and fixtures"],
    image: photo("bathrooms", "gold-fixture-shower"),
  },
  {
    slug: "basements",
    title: "Basement Finishing",
    short: "Turn the basement into real living space.",
    text: "A bar and kitchenette, a media room, a home spa with a sauna: we finish basements into rooms your family will actually use, with framing, lighting and finishes done right.",
    points: ["Bars, kitchenettes and media rooms", "Saunas and home gyms", "Framing, drywall, lighting and floors"],
    image: photo("basements", "basement-kitchen-bar"),
  },
  {
    slug: "decks",
    title: "Deck Building",
    short: "Custom decks for your outdoor space.",
    text: "High-grade timber and composite decks, screened porches and stairs, sized to your yard and finished to match your home's exterior.",
    points: ["Timber and composite materials", "Screened porches and railings", "Any size, style and finish"],
    image: photo("outdoor", "screened-porch-deck"),
  },
  {
    slug: "interiors",
    title: "Interior Remodeling",
    short: "Open floor plans, ceilings and stairs.",
    text: "Opening walls, raising and beaming ceilings, new flooring, stair upgrades and fireplaces: we reshape the rooms you live in every day.",
    points: ["Open floor plans and vaulted ceilings", "Stair upgrades and fireplaces", "Flooring, trim and paint"],
    image: photo("interiors", "vaulted-beam-dining"),
  },
  {
    slug: "exteriors",
    title: "Exteriors & Additions",
    short: "Curb appeal, sheds and outdoor buildings.",
    text: "Exterior repaints, garage doors, siding and new outbuildings that change how your home looks from the street.",
    points: ["Exterior paint and siding", "Garage doors and trim", "Sheds and outbuildings"],
    image: photo("exterior", "after-house"),
  },
];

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
    a: "Across the Atlanta metropolitan area, North Georgia and South Georgia. Not sure if you're in range? Just call and ask.",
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
    a: "Call (678) 736-0315 or (678) 525-1010, or send the form on our contact page. We'll set up a visit at a time that works for you.",
  },
];

/** Regions for the service-area diagram (x, y in a 600 × 440 drawing).
 *  It is a schematic, not a real map. */
export const AREA_REGIONS: { name: string; note: string; x: number; y: number; main?: boolean }[] = [
  { name: "North Georgia", note: "Up to the mountains", x: 300, y: 70 },
  { name: "Atlanta Metro", note: "The whole metro area", x: 300, y: 205, main: true },
  { name: "South Georgia", note: "Down to the south", x: 300, y: 370 },
];
