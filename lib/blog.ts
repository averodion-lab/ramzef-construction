/* Blog posts. Each one lives at /blog/<slug>/ and links to the service it is
   about, so readers can go straight from advice to an estimate.
   Rule (same as the service pages): no made-up numbers, prices, timelines,
   warranties or licenses. General advice is fine; claims about Ramzef must be
   confirmed by the owner. */

export type BlogSection = {
  heading?: string;
  paragraphs: string[];
  list?: string[];
  image?: { src: string; alt: string };
};

export type BlogPost = {
  slug: string;
  /** <title> tag, under about 60 characters. */
  seoTitle: string;
  /** Meta description, about 150 characters. */
  description: string;
  /** Big heading on the page: first line, then the italic accent line. */
  heading: [string, string];
  /** Full title used on cards and in structured data. */
  title: string;
  excerpt: string;
  topic: string;
  date: string; // ISO yyyy-mm-dd
  minutes: number;
  image: { src: string; alt: string };
  /** Search phrases this post targets (meta keywords). */
  keywords: string[];
  /** The service page this post points to. */
  service: { href: string; label: string };
  sections: BlogSection[];
};

export const POSTS: BlogPost[] = [
  {
    slug: "how-historic-restoration-adds-value",
    seoTitle: "Does Historic Restoration Add Value?",
    description:
      "Why restoring an older Georgia home, instead of gutting it, protects its character and its value. What to keep, what to update and where to start.",
    heading: ["How restoration", "adds value."],
    title: "How historic restoration adds value to an older home",
    excerpt:
      "An old house is worth more for what it already has. Here's how a careful restoration protects that character, fixes what's hidden, and makes the home easier to sell or to live in for decades.",
    topic: "Historic restoration",
    date: "2026-12-07",
    minutes: 6,
    image: { src: "/images/restoration/after-built-in-cabinets.jpg", alt: "Restored 1800s home with white built-in cabinets and hardwood floors" },
    keywords: ["historic home restoration Georgia", "does restoration add value", "old house renovation Atlanta", "restoring an older home", "Georgia historic tax incentives"],
    service: { href: "/services/historic-restoration/", label: "Historic restoration" },
    sections: [
      {
        paragraphs: [
          "Older homes have something new construction can't copy: tall ceilings, solid wood, hand-cut trim and a story. Buyers notice it the moment they walk in. But those same homes often hide tired wiring, old plumbing, worn-out bathrooms and layouts that don't fit the way people live today.",
          "A good restoration does both jobs at once. It keeps what makes the house special and quietly fixes what doesn't work. Done well, that's what turns an \"old house\" into a home people want to pay for.",
        ],
      },
      {
        heading: "1. Character is the selling point, so protect it",
        paragraphs: [
          "The fastest way to lose an old home's value is to strip out its personality. Original floors, doors, trim, built-ins and windows are hard and expensive to replace, and they're often the first thing buyers fall in love with.",
          "Before anything comes out, decide what can be saved. Wood floors can often be sanded and refinished. Built-ins can be repaired and painted. Trim can be matched where pieces are missing. Keeping these details is usually what separates a restoration from a flip.",
        ],
        image: { src: "/images/restoration/during-old-wall-opened.jpg", alt: "An old wall opened up during a restoration, showing the original board siding" },
      },
      {
        heading: "2. Fix what you can't see",
        paragraphs: [
          "Old houses earn their reputation for surprises. When walls are opened, you find out what's really there: old wiring, tired plumbing, past water damage or framing that was patched decades ago.",
          "These fixes don't show up in listing photos, but they matter just as much. They make the home safer, cheaper to insure and maintain, and much easier to get through a buyer's inspection. A restoration that only touches the surfaces leaves the real problems for the next owner, and buyers' inspectors are good at finding them.",
        ],
      },
      {
        heading: "3. Bring kitchens and bathrooms into this century",
        paragraphs: [
          "Kitchens and bathrooms are where people expect modern comfort, even in a historic home. The trick is to update them in a way that fits the house.",
        ],
        list: [
          "Choose finishes with a period feel: subway tile, basketweave or hex floors, pedestal sinks, wainscoting and classic fixtures.",
          "Hide the modern parts: good lighting, ventilation, plenty of outlets and a glass shower that doesn't fight the old trim.",
          "Keep the room's proportions. A bathroom that looks like it belongs in the house adds more than one that looks dropped in from a new build.",
        ],
        image: { src: "/images/restoration/bath-pedestal-sink-shower.jpg", alt: "Restored bathroom in an 1800s home with a pedestal sink, subway-tile shower and basketweave floor" },
      },
      {
        heading: "4. Make the layout work without erasing the house",
        paragraphs: [
          "Many older homes have small, closed-off rooms. Opening one wall, adding a closet or reworking a back room can make the whole house easier to live in. The goal is flow and light, not turning a Victorian into an open-plan loft.",
        ],
      },
      {
        heading: "5. Check for historic incentives before you start",
        paragraphs: [
          "If your home is in a historic district or listed on the National Register, there may be rules about what can change on the outside, and there may also be help. Georgia's Historic Preservation Division runs a state tax incentive program for qualifying rehabilitations of historic homes. Check eligibility and the requirements with them before work begins, because the rules usually apply to how the work is done, not just the result.",
        ],
      },
      {
        heading: "Where restoration pays off most",
        paragraphs: [
          "Every house is different, but the pattern is the same: buyers pay for character they can see and peace of mind they can trust. A restoration that keeps the first and adds the second gives an older home its best chance, whether you're selling next year or staying for the next twenty.",
          "We recently finished a restoration of a home from the late 1800s: original details kept and bathrooms rebuilt with period finishes. You can see the photos and videos on our historic restoration page.",
        ],
      },
    ],
  },
  {
    slug: "how-a-deck-adds-value",
    seoTitle: "Does a New Deck Add Value to a Home?",
    description:
      "Why a well-built deck or screened porch is one of the most useful upgrades for a Georgia home, and how to choose size, materials and features.",
    heading: ["How a deck", "adds value."],
    title: "How a new deck adds value to your home",
    excerpt:
      "In Georgia you can use a good deck most of the year. Here's why a deck or screened porch adds value, and how to plan one that buyers and your family will both love.",
    topic: "Decks & porches",
    date: "2026-12-08",
    minutes: 5,
    image: { src: "/images/outdoor/deck-stairs-step-lights.jpg", alt: "Composite deck stairs with step lights and black railings" },
    keywords: ["does a deck add value", "deck builder Atlanta", "composite vs wood deck Georgia", "screened porch cost value", "new deck ROI"],
    service: { href: "/services/deck-building/", label: "Deck building" },
    sections: [
      {
        paragraphs: [
          "A deck is one of the few remodeling projects that adds a whole new room to your home without moving a single wall. In Georgia, with long springs and falls and warm summer evenings, that outdoor room gets used for most of the year.",
          "Industry reports that track remodeling costs and resale, like the annual Cost vs. Value report, regularly list deck additions among the projects that recover a solid share of their cost when a home sells. But the bigger return is usually the one you get while you live there.",
        ],
      },
      {
        heading: "1. More living space for less than an addition",
        paragraphs: [
          "Building an indoor addition means a foundation, a roof, insulation, heating and cooling. A deck skips most of that and still gives you a place to eat, grill, relax and host. For many families it becomes the most-used \"room\" from April to October.",
        ],
        image: { src: "/images/outdoor/screened-porch-deck.jpg", alt: "Screened porch and deck with stairs to the yard" },
      },
      {
        heading: "2. Buyers see it in the listing photos",
        paragraphs: [
          "Outdoor living space photographs well and helps a home stand out online. A clean, solid deck tells buyers the home has been cared for. A soft, faded or wobbly one does the opposite and ends up on the inspection report.",
        ],
      },
      {
        heading: "3. Choose materials for Georgia weather",
        paragraphs: ["Heat, humidity, summer storms and pine pollen are hard on outdoor wood. You have two main choices:"],
        list: [
          "Pressure-treated wood costs less up front and looks great when it's sealed and maintained, but it needs regular cleaning and staining.",
          "Composite boards cost more to start, but they resist rot and fading and don't need staining. Many homeowners find the time they save is worth it.",
        ],
      },
      {
        heading: "4. The details that make it feel finished",
        paragraphs: ["The difference between a platform and a deck people love is in the details:"],
        list: [
          "Wide, comfortable stairs down to the yard.",
          "Step lights and railing lights for safe evenings.",
          "Railings that match the house: black metal balusters, cable railing or classic wood.",
          "A screened porch underneath or alongside, so you can sit outside without the bugs.",
          "Built-in benches or planters to make the space feel like a room.",
        ],
        image: { src: "/images/outdoor/screened-porch-composite-steps.jpg", alt: "Screened porch with composite steps, step lights and black railings" },
      },
      {
        heading: "5. Build it right, or it costs you later",
        paragraphs: [
          "A deck is a structure people stand on, sometimes high off the ground. Footings, beams, joist spacing, how the deck is attached to the house and the railing heights all matter for safety and for the home inspection when you sell. Most decks in Georgia need a building permit from your city or county, so ask any contractor how they handle it.",
        ],
      },
      {
        heading: "Planning your deck",
        paragraphs: [
          "Start with how you want to use it: dinners for six, a grill and a hot tub, or a quiet screened corner for morning coffee. Then size the deck to the yard and the house, not the other way around. A good builder will walk the space with you and explain the options in wood and composite before you commit.",
        ],
      },
    ],
  },
  {
    slug: "planning-a-remodel-checklist",
    seoTitle: "Remodel Planning: 8 Things to Decide",
    description:
      "Planning a kitchen, bathroom or basement remodel in Georgia? Eight things to decide before your free estimate, so you get a clear price and fewer surprises.",
    heading: ["Planning a remodel?", "Start here."],
    title: "Planning a remodel: 8 things to decide before your estimate",
    excerpt:
      "A little planning before the first visit gets you a clearer estimate, a smoother project and fewer surprises. Here are the eight things worth thinking about first.",
    topic: "Planning",
    date: "2026-12-09",
    minutes: 6,
    image: { src: "/images/kitchens/white-kitchen-navy-island.jpg", alt: "White shaker kitchen with a navy island" },
    keywords: ["how to plan a remodel", "remodeling checklist", "questions to ask a contractor", "kitchen remodel planning", "bathroom remodel planning Atlanta"],
    service: { href: "/contact/", label: "Free estimate" },
    sections: [
      {
        paragraphs: [
          "Most remodeling stress comes from decisions made too late: a tile picked in a hurry, a budget that was never really set, a wall that \"should\" come out. You don't need a full design before you call a contractor, but a few answers will make your estimate far more accurate and your project far calmer.",
        ],
      },
      {
        heading: "1. What isn't working today?",
        paragraphs: [
          "Write down what bothers you about the space: not enough counter space, a tub nobody uses, a dark basement, no place to sit outside. Problems are more useful than a Pinterest board, because they tell your contractor what the finished room has to fix.",
        ],
      },
      {
        heading: "2. Your must-haves and nice-to-haves",
        paragraphs: [
          "Split your list in two. Must-haves are the reasons you're remodeling. Nice-to-haves are the things you'd add if the budget allows. This makes it easy to adjust the scope without losing what matters.",
        ],
      },
      {
        heading: "3. A real budget range",
        paragraphs: [
          "Decide what you're comfortable spending, and keep part of it in reserve for surprises, especially in older homes. Sharing a range with your contractor isn't a negotiating mistake. It lets them suggest materials and options that fit, instead of pricing a project you'd never build.",
        ],
      },
      {
        heading: "4. How long the room can be out of use",
        paragraphs: [
          "A kitchen or the only full bathroom being out of action changes daily life. Think about where you'll cook or shower, and whether there are dates that matter, like a holiday, a new baby or a family visit. Tell your contractor up front so the schedule can work around them.",
        ],
        image: { src: "/images/bathrooms/gold-fixture-shower.jpg", alt: "Walk-in shower with marble tile and brushed gold fixtures" },
      },
      {
        heading: "5. Your style, in pictures",
        paragraphs: [
          "Save a handful of photos of rooms you like, and a few you don't. Notice what repeats: warm wood or white paint, black or gold fixtures, busy tile or calm. Five clear pictures say more than fifty saved ones.",
        ],
      },
      {
        heading: "6. Any walls, plumbing or layout changes",
        paragraphs: [
          "Moving a sink, opening a wall or turning a tub into a walk-in shower is very doable, but it changes the scope. Mention these ideas at the first visit so the estimate includes them, rather than adding them later.",
        ],
      },
      {
        heading: "7. Which materials you'll choose, and when",
        paragraphs: [
          "Cabinets, counters, tile, fixtures and flooring drive both the look and the price. Decide whether you want to pick everything yourself or get recommendations, and try to finalize choices before work starts. Late changes are the most common reason projects slip.",
        ],
      },
      {
        heading: "8. Questions to ask every contractor",
        paragraphs: ["Before you sign, make sure you know:"],
        list: [
          "Are you licensed and insured? Can I see proof?",
          "Who will be on site day to day, and who do I call with questions?",
          "Is the estimate written and itemized?",
          "Who handles permits and inspections?",
          "What does your warranty cover?",
          "Can I talk to past clients or read your reviews?",
        ],
      },
      {
        heading: "Ready for the next step?",
        paragraphs: [
          "Bring your list to a free estimate. We'll visit your home, look at the space, listen to what you want and give you an honest price before any work starts. No pressure.",
        ],
      },
    ],
  },
];

export const postUrl = (p: BlogPost) => `/blog/${p.slug}/`;

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
