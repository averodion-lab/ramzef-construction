/* Blog posts. Each one lives at /blog/<slug>/ and links to the service it is
   about, so readers can go straight from advice to an estimate.
   Rule (same as the service pages): no made-up numbers, prices, timelines,
   warranties or licenses. General advice is fine; claims about Ramzef must be
   confirmed by the owner. Published averages are fine when the text names the
   source (bathroom and kitchen cost posts: Cost vs. Value 2025, jlconline.com/
   cost-vs-value/2025/south-atlantic/atlanta-ga/, and the Houzz 2026 studies). */

export type BlogSection = {
  heading?: string;
  paragraphs: string[];
  list?: string[];
  image?: { src: string; alt: string };
  /** A link to the page that covers this in more depth. */
  more?: { href: string; label: string };
};

export type BlogPost = {
  slug: string;
  /** <title> tag, under about 60 characters. */
  seoTitle: string;
  /** Meta description, about 150 characters. */
  description: string;
  /** Big heading on the page: first line, then the second line. */
  heading: [string, string];
  /** Full title used on cards and in structured data. */
  title: string;
  excerpt: string;
  topic: string;
  date: string; // ISO yyyy-mm-dd, or a full time with zone (2026-12-18T14:00:00-05:00)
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
  {
    slug: "bathroom-remodel-ideas-that-add-value",
    seoTitle: "Bathroom Remodel Ideas That Add Value",
    description:
      "Bathroom remodel ideas that add comfort and value to a Georgia home: walk-in showers, double vanities, lighting, tile and the hidden work that matters most.",
    heading: ["Bathroom ideas", "that add value."],
    title: "Bathroom remodel ideas that add value to your home",
    excerpt:
      "A bathroom is small, but buyers and families judge a home by it. These are the upgrades that make the biggest difference, from walk-in showers to the waterproofing nobody sees.",
    topic: "Bathrooms",
    date: "2026-12-13",
    minutes: 6,
    image: { src: "/images/before-after/spa-bath-room-after.jpg", alt: "Remodeled primary bathroom with a walnut double vanity, lit mirrors and a glass shower with a freestanding tub" },
    keywords: ["bathroom remodel ideas", "bathroom remodel that adds value", "walk-in shower remodel Atlanta", "tub to shower conversion Georgia", "master bathroom renovation", "bathroom remodeling Canton GA"],
    service: { href: "/services/bathroom-remodeling/", label: "Bathroom remodeling" },
    sections: [
      {
        paragraphs: [
          "Bathrooms are some of the smallest rooms in a house, but they carry a lot of weight. Buyers open the bathroom door and decide within seconds whether a home has been cared for. Families feel it every morning. That's why a bathroom remodel is one of the most common projects we're asked about.",
          "You don't need to do everything at once. These are the upgrades that make the biggest difference, and the ones worth getting right.",
        ],
      },
      {
        heading: "1. A walk-in shower that's easy to use",
        paragraphs: [
          "Turning an old tub or a cramped shower stall into a walk-in shower is one of the most requested bathroom projects. A low or curbless entry, a glass panel instead of a curtain, a built-in niche for bottles and a bench make a shower feel bigger and work better as you get older.",
          "One tip: if this is the only tub in the house, think twice before removing it. Families with small children often look for at least one bathtub. In a primary bathroom, a freestanding tub next to the shower, or inside a glass wet room, gives you both.",
        ],
        image: { src: "/images/bathrooms/gold-fixture-shower.jpg", alt: "Walk-in shower with marble tile and brushed gold fixtures" },
      },
      {
        heading: "2. A vanity with room for two",
        paragraphs: [
          "In a primary bathroom, a double vanity is near the top of most buyers' wish lists. Two sinks, a stone or quartz top and real drawer space end the morning traffic jam. Even in a smaller bathroom, a vanity with drawers instead of an open cabinet makes the room easier to keep tidy.",
        ],
        image: { src: "/images/bathrooms/walnut-vanity-lit-mirrors.jpg", alt: "Walnut double vanity with lit mirrors beside a glass shower" },
      },
      {
        heading: "3. Light it properly",
        paragraphs: ["Bad lighting makes even a new bathroom feel dated. A good plan has layers:"],
        list: [
          "Recessed ceiling lights for the whole room, including one over the shower rated for wet areas.",
          "Light at face level, from lit mirrors or sconces on either side of the mirror, so there are no shadows when you shave or do makeup.",
          "A window or a quiet exhaust fan, so the room dries out after every shower.",
        ],
      },
      {
        heading: "4. Tile that will still look good in ten years",
        paragraphs: [
          "Large-format tile, marble-look porcelain and simple patterns age well. Fewer grout lines mean less cleaning. If you want personality, put it in one place, like a feature wall, the shower niche or the fixtures, and keep the rest calm. Brushed gold and matte black fixtures are popular right now and look great against white or marble tile.",
        ],
      },
      {
        heading: "5. The work you never see matters most",
        paragraphs: [
          "The most important part of a bathroom remodel is behind the tile: waterproofing the shower, sloping the floor to the drain, solid backing for grab bars and glass, and plumbing that's done right. Water damage from a shower that wasn't sealed properly is one of the most expensive problems a homeowner can face, and it often doesn't show until years later.",
          "When you compare contractors, ask how they waterproof a shower. A clear answer is a good sign.",
        ],
      },
      {
        heading: "6. When to take it down to the studs",
        paragraphs: [
          "Sometimes a refresh isn't enough. If the layout doesn't work, the floor is damaged or you want to move the shower, tub or vanity, it's often better to start over. That means removing everything down to the framing, fixing what's underneath and rebuilding the room the way you want it.",
          "That's what we did in the primary bathroom pictured at the top of this article. The room was taken down to the studs, the old tub and broken floor came out, and it was rebuilt with a walnut double vanity, lit mirrors and a walk-in glass shower with a freestanding tub inside. You can compare the before and after on our bathroom remodeling page.",
        ],
        image: { src: "/images/before-after/spa-bath-room-before.jpg", alt: "The same bathroom before the remodel, taken down to the studs" },
      },
      {
        heading: "Planning your bathroom",
        paragraphs: [
          "Start with what bothers you today: no storage, a tub nobody uses, bad light, a shower that leaks. Then decide what you'd love to have. Bring both lists to a free estimate, and a good contractor will tell you what's possible in your space and what it involves before any work starts.",
        ],
      },
    ],
  },
  {
    slug: "how-much-does-a-remodel-cost",
    seoTitle: "How Much Does a Remodel Cost?",
    description:
      "What really sets the price of a kitchen, bathroom, basement or deck project in Georgia, how to set a realistic budget and how to compare estimates.",
    heading: ["What sets the cost", "of a remodel."],
    title: "How much does a remodel cost? What really sets the price",
    excerpt:
      "It's the first question everyone asks. Here's what actually moves the price of a kitchen, bathroom, basement or deck, how to plan a budget that holds, and how to compare estimates fairly.",
    topic: "Planning",
    date: "2026-12-16T15:00:00-05:00",
    minutes: 7,
    image: { src: "/images/kitchens/white-kitchen-wall-ovens.jpg", alt: "White shaker kitchen with double wall ovens, a black range hood and gray plank floors" },
    keywords: [
      "how much does a kitchen remodel cost",
      "how much does a bathroom remodel cost",
      "cost to finish a basement",
      "how much does a deck cost",
      "remodeling cost Atlanta",
      "remodel budget",
      "comparing contractor estimates",
    ],
    service: { href: "/contact/", label: "Free estimate" },
    sections: [
      {
        paragraphs: [
          "\"How much will it cost?\" is the first thing almost every homeowner asks, and it's the right question. The honest answer is that it depends on your home and what you want, which is why the averages you find online are so far apart: they mix small refreshes with full rebuilds.",
          "What you can know before anyone gives you a number is what moves the price. Once you understand that, you can set a budget that holds, decide where to spend and where to save, and read an estimate with confidence.",
        ],
      },
      {
        heading: "1. Size and scope: refresh or rebuild?",
        paragraphs: [
          "The biggest factor is how much changes. Painting cabinets, new counters and new fixtures is one kind of project. Taking a room down to the studs, moving walls and changing the layout is a very different one. Keeping the layout you have is the single easiest way to keep the cost down.",
        ],
      },
      {
        heading: "2. Moving plumbing, gas and electrical",
        paragraphs: [
          "Moving a sink, toilet, shower or range means opening walls and floors and running new lines. Adding lighting, outlets or appliances can mean new circuits, and some older homes need an electrical panel upgrade to carry the load. None of this shows when the room is finished, but it is a real part of the price.",
        ],
      },
      {
        heading: "3. Materials and finishes",
        paragraphs: ["Two rooms with the same layout can be priced very differently because of what goes into them:"],
        list: [
          "Cabinets: stock, semi-custom or fully custom.",
          "Counters: laminate, quartz or natural stone like marble and granite.",
          "Tile: large simple tile installs faster than small mosaics or detailed patterns, so the pattern affects labor as well as material.",
          "Fixtures: faucets, shower systems, lighting and hardware range from basic to designer.",
          "Decking: pressure-treated wood costs less up front; composite costs more but needs far less upkeep.",
        ],
        image: { src: "/images/bathrooms/gold-fixture-shower.jpg", alt: "Walk-in shower with marble tile and brushed gold fixtures" },
      },
      {
        heading: "4. What's behind the walls",
        paragraphs: [
          "Older homes often hide surprises: rotted subfloor under a toilet, old wiring, past water damage or floors that aren't level. A good contractor will tell you what's likely in a home like yours, but nobody can see through drywall. That's why many homeowners keep 10 to 20 percent of their budget aside for the unexpected. If you don't need it, it's a nice bonus.",
        ],
      },
      {
        heading: "5. Permits, access and the site",
        paragraphs: [
          "Structural, plumbing and electrical work, new decks and finished basements usually need a permit and inspections from your county or city. A deck on a steep North Georgia lot needs taller posts and deeper footings than one on flat ground, and a basement with tight access takes more time to get materials in and out. These details are part of an honest price.",
        ],
      },
      {
        heading: "6. What drives the price, room by room",
        paragraphs: [],
        list: [
          "Kitchens: cabinets and counters are usually the biggest share, followed by appliances and any layout changes.",
          "Bathrooms: a small room still needs plumbing, electrical, waterproofing, tile and glass, so the skilled labor adds up. The shower is often the biggest single item.",
          "Basements: dealing with moisture comes first. Bedrooms need egress windows, and adding a bathroom or a bar means new plumbing.",
          "Decks: size, height, material, stairs and railings set the price. A roof or screened porch adds more.",
        ],
        image: { src: "/images/basements/basement-kitchen-bar.jpg", alt: "Finished basement with a kitchen bar and LED ceiling" },
      },
      {
        heading: "7. How to compare estimates fairly",
        paragraphs: [
          "The lowest number isn't always the lowest price. Before you compare, make sure each estimate covers the same work:",
        ],
        list: [
          "Is everything included: demolition, hauling away debris, permits, cleanup?",
          "Are materials specified, or are there \"allowances\"? An allowance that's too low makes an estimate look cheaper than the job will really be.",
          "Is it in writing, with a clear payment schedule tied to work that's finished?",
          "How are changes handled if you decide to add or change something along the way?",
        ],
      },
      {
        heading: "Getting a real number for your home",
        paragraphs: [
          "The fastest way to a real price is an estimate in your home. Have a few photos ready of rooms you like, a list of what bothers you about your space today, and a budget range you're comfortable with. Sharing the range isn't a trap: it helps a good contractor show you what's possible and where your money does the most.",
          "Our estimates are free, and we'll walk you through what's included line by line.",
        ],
      },
    ],
  },
  {
    slug: "how-long-does-a-remodel-take",
    seoTitle: "How Long Does a Remodel Take?",
    description:
      "What decides how long a kitchen, bathroom, basement or deck project takes, step by step, plus permits, common delays and how to live through it.",
    heading: ["How long a remodel", "really takes."],
    title: "How long does a remodel take? A step-by-step look",
    excerpt:
      "After cost, it's the question we hear most. Here's where the time really goes, from choices and permits to tile and final inspection, and how to keep your project on schedule.",
    topic: "Planning",
    date: "2026-12-18T14:00:00-05:00",
    minutes: 7,
    image: { src: "/images/interiors/open-plan-kitchen-view.jpg", alt: "Open living space with new flooring and a kitchen island" },
    keywords: [
      "how long does a kitchen remodel take",
      "how long does a bathroom remodel take",
      "how long does it take to finish a basement",
      "how long does it take to build a deck",
      "do I need a permit to remodel",
      "remodel timeline",
    ],
    service: { href: "/contact/", label: "Free estimate" },
    sections: [
      {
        paragraphs: [
          "Right after \"how much?\" comes \"how long?\" It's a fair question: you'll be living around the work. The surprise for most people is that the work in your home is often the shorter part. A lot of the time goes into decisions, ordering and permits before anyone picks up a hammer.",
          "Knowing the steps helps you plan around them, and it's the best way to keep a project from dragging on.",
        ],
      },
      {
        heading: "1. Decisions come first",
        paragraphs: [
          "Layout, cabinets, counters, tile, fixtures, paint colors, decking material: every choice should be made before demolition starts. Changing your mind once the room is open is the most common reason projects run long. A few extra weeks of planning can save many more later.",
        ],
      },
      {
        heading: "2. Ordering materials",
        paragraphs: [
          "Custom cabinets, special-order tile, windows and some fixtures can take weeks to arrive. Good contractors order these early and start demolition only once the key items are on their way, so your room isn't torn apart while everyone waits for a delivery.",
        ],
      },
      {
        heading: "3. Do I need a permit?",
        paragraphs: [
          "Often, yes. In Georgia, permits are handled by your county or city, so the rules in Cherokee County can differ from Fulton or Cobb. As a general rule, structural changes, new plumbing or electrical work, new decks and finished basements need a permit, while painting, new flooring or swapping a vanity usually don't. Your contractor normally applies for it.",
          "Permits come with inspections at set stages, such as footings for a deck, framing, and rough plumbing and electrical before the walls are closed. Each one is a short pause in the work, and it protects you: it's a second set of eyes on the parts you'll never see again.",
        ],
        image: { src: "/images/outdoor/two-story-deck-framing.jpg", alt: "Two-story deck being framed behind a house" },
      },
      {
        heading: "4. The order of work in your home",
        paragraphs: ["Once work starts, most interior remodels follow the same steps:"],
        list: [
          "Protect the rest of the house, then demolition.",
          "Framing and any structural repairs.",
          "Rough plumbing and electrical, then inspection.",
          "Insulation and drywall.",
          "Tile and flooring.",
          "Cabinets, then counters, which are usually measured after the cabinets are in and made to fit.",
          "Fixtures, trim and paint.",
          "Final inspection and a walk-through to catch the last details.",
        ],
      },
      {
        heading: "5. Typical time frames for each project",
        paragraphs: [
          "Every home is different, but home-improvement guides and contractors across the country give fairly similar ranges for the work on site. Planning, choices and ordering come on top of these.",
        ],
        list: [
          "Kitchens: about 1 to 2 weeks for a cosmetic refresh (paint, backsplash, hardware), 4 to 8 weeks when cabinets, counters and appliances are replaced, and 8 to 12 weeks or more for a full remodel that moves walls. From first plans to a finished kitchen, 3 to 6 months is common, mostly because custom cabinets can take weeks to make. The wait between installing cabinets and getting counters made to measure is often the longest single pause, so plan a temporary kitchen with a microwave and a fridge in another room.",
          "Bathrooms: about 1 to 3 weeks for a light refresh, 3 to 6 weeks for a moderate remodel, and 6 to 10 weeks for a full remodel down to the studs, especially when the shower, tub or toilet moves. It's a small room with many trades: waterproofing and tile need time to cure, and glass shower doors are measured after the tile is done.",
          "Basements: about 4 to 8 weeks for most finished basements, longer for large spaces or ones with a bathroom, bar or kitchen. Any moisture problem is fixed first, and framing, egress windows for bedrooms and inspections add steps.",
          "Decks: a few days for a small, simple deck and about 1 to 3 weeks for a standard deck with stairs and railings. Two-story, multi-level or covered decks and screened porches take longer. Footings are inspected before framing starts, and outdoor work depends on the weather.",
        ],
        image: { src: "/images/bathrooms/walk-in-shower.jpg", alt: "Curbless walk-in shower with large-format tile" },
      },
      {
        heading: "6. What causes delays (and how to avoid them)",
        paragraphs: [],
        list: [
          "Late or changed selections: decide early and put it in writing.",
          "Hidden damage: older homes can hide rot or old wiring. Fixing it right takes a little time.",
          "Back-ordered items: order early, and have a second choice ready.",
          "Weather: rain and cold slow outdoor work like decks and exteriors.",
          "Inspection scheduling: your county sets the calendar, so a good contractor plans around it.",
        ],
      },
      {
        heading: "Ask for a schedule with your estimate",
        paragraphs: [
          "At your estimate, ask what happens week by week, when you'll be without a kitchen or bathroom, and who to call with questions. If you have a holiday, a graduation or guests coming, say so up front so the work can be planned around it.",
          "We're happy to walk you through how a project like yours would go, step by step, at a free estimate.",
        ],
      },
    ],
  },
  {
    slug: "kitchen-remodel-ideas-guide",
    seoTitle: "Kitchen Remodel Ideas: A Planning Guide",
    description:
      "Kitchen remodel ideas that work: layout, island size, cabinets, quartz vs granite counters, lighting and floors, plus what to ask before you hire.",
    heading: ["Kitchen remodel ideas", "that really work."],
    title: "Kitchen remodel ideas: layout, island, cabinets, counters and lighting",
    excerpt:
      "The kitchen is the room people search for most before they remodel. Here's how to plan one that works every day: the layout, the island, cabinets, quartz or granite, lighting and floors, and what to ask your contractor.",
    topic: "Kitchens",
    date: "2026-12-22T09:00:00-05:00",
    minutes: 8,
    image: { src: "/images/kitchens/walnut-waterfall-island.jpg", alt: "Walnut kitchen with a marble waterfall island" },
    keywords: [
      "kitchen remodel ideas",
      "kitchen remodel Atlanta",
      "kitchen island ideas",
      "quartz vs granite countertops",
      "kitchen cabinet ideas",
      "kitchen lighting ideas",
      "kitchen remodel Canton GA",
    ],
    service: { href: "/services/kitchen-remodeling/", label: "Kitchen remodeling" },
    sections: [
      {
        paragraphs: [
          "Of all the rooms in a house, the kitchen is the one people research most before they remodel, and for good reason. It's where you cook, eat, help with homework and end up standing with guests at every party. It also has the most moving parts: plumbing, gas, electrical, cabinets, stone, lighting and appliances all have to fit together.",
          "Pretty photos are a good start, but the kitchens people love years later are the ones that were planned around how the family actually lives. Here's how to think it through, one decision at a time.",
        ],
      },
      {
        heading: "1. Start with how you use the kitchen",
        paragraphs: [
          "Before picking a single finish, make a short list. Who cooks, and how often? Do two people cook at once? Do the kids do homework at the counter? Do you host big holidays, or is it mostly weeknight dinners? Where do the groceries land, and where does the mail pile up?",
          "Then write down what bothers you today: not enough counter space, a corner cabinet nobody can reach, a dark work area, a fridge door that blocks the walkway. A good remodel fixes those first. The answers shape everything else on this list.",
        ],
      },
      {
        heading: "2. Layout: plan zones, and keep the plumbing if you can",
        paragraphs: [
          "Most kitchen layouts are some version of a galley, an L, a U or an open plan with an island. Whatever the shape, think in zones: a place to prep, a place to cook, a place to clean up and a place to store food, with the sink, range and fridge close enough to move between easily but not crowding each other.",
          "One of the biggest choices is whether to keep the sink, range and dishwasher where they are. Leaving plumbing and gas in place keeps a project simpler. Moving them is often worth it, especially when you open a wall to the living room, but it should be a deliberate decision, not a surprise.",
        ],
        image: { src: "/images/kitchens/white-kitchen-navy-island.jpg", alt: "White shaker kitchen with a navy island and double wall ovens" },
      },
      {
        heading: "3. The island: size it for the room, not the photo",
        paragraphs: [
          "An island is on almost every wish list, and it earns its place: extra prep space, storage, seating and somewhere for people to gather without being in the cook's way. The mistake is making it too big for the room.",
          "The National Kitchen & Bath Association's planning guidelines are a useful check. They recommend walkways of at least 42 inches around a work area for one cook and 48 inches for two, and about 24 inches of counter width for each seat. If the island you want leaves less room than that, a smaller island, a peninsula or a table may work better.",
        ],
        list: [
          "Decide what the island is for: prep, cleanup (with a sink), cooking (with a cooktop), seating or storage.",
          "Plan outlets on the island; it's where small appliances end up.",
          "A waterfall edge, where the stone runs down the sides, makes the island the centerpiece of the room.",
        ],
      },
      {
        heading: "4. Cabinets: more drawers, taller uppers",
        paragraphs: [
          "Cabinets take up most of the space and most of what you see. Shaker doors stay the most popular because they suit almost any style, from white and classic to navy, green or black. Wood tones like walnut and cherry are back too, often paired with a lighter counter.",
        ],
        list: [
          "Deep drawers for pots and dishes are easier to use than base cabinets with shelves.",
          "Cabinets that go up to the ceiling add storage and avoid a dusty gap on top.",
          "Pull-outs for trash and recycling, a spice drawer and a tray divider over the oven make daily life easier.",
          "Open shelves look great in a section or two; full walls of them need more dusting and tidying.",
        ],
        image: { src: "/images/kitchens/navy-farmhouse-sink-shelves.jpg", alt: "Navy cabinets with brass pulls, a farmhouse sink, floating wood shelves and a white herringbone wall" },
      },
      {
        heading: "5. Countertops: quartz or granite?",
        paragraphs: [
          "It's one of the most searched kitchen questions, and both are excellent choices. The difference is in how they're made and how you live with them.",
        ],
        list: [
          "Quartz is engineered from crushed quartz and resin. It isn't porous, so it doesn't need sealing and resists stains, and the color is consistent from slab to slab. It doesn't like direct heat, so use trivets for hot pans.",
          "Granite is natural stone, cut from the earth, so every slab is one of a kind. It handles heat well. Because it's porous, it should be sealed from time to time to keep stains out.",
          "Marble and marble-look quartz give the classic white veined look; real marble is softer and shows etching from acids like lemon juice and wine.",
        ],
      },
      {
        heading: "6. Lighting in layers",
        paragraphs: [
          "Lighting is the upgrade people most often wish they'd spent more on. A single ceiling fixture leaves you working in your own shadow. Plan three layers: general light from recessed fixtures, task light under the upper cabinets right over the counters, and pendants over the island or sink that double as decoration. Put them on separate switches or dimmers so the kitchen works for cooking at noon and for dinner at night.",
        ],
        image: { src: "/images/kitchens/cherry-kitchen-island.jpg", alt: "Cherry kitchen with a stone island and crystal pendants" },
      },
      {
        heading: "7. Floors, backsplash and the finishing touches",
        paragraphs: [
          "Kitchen floors take water, dropped pans and a lot of foot traffic. Tile and luxury vinyl plank both hold up well; hardwood is beautiful and works when spills are wiped up quickly. If the kitchen opens to the living room, running the same floor through both makes the space feel bigger.",
          "The backsplash is where you can have fun: subway tile, herringbone, zellige-style tile or a full slab of the counter stone. Hardware, faucet and light fixtures are the jewelry of the room; matching their finish (black, brass or nickel) ties it together.",
        ],
      },
      {
        heading: "8. Questions to ask before you hire",
        paragraphs: ["A kitchen is a big project, so ask every contractor the same questions and compare the answers:"],
        list: [
          "Will you visit my home and measure before you give me a price?",
          "What exactly does the estimate include: demolition, plumbing, electrical, drywall, paint, cleanup?",
          "Who orders the cabinets, counters and appliances, and how long do they take to arrive?",
          "What will the schedule look like, and how long will I be without a working kitchen?",
          "How will you protect the rest of my home from dust, and who do I call with questions?",
        ],
      },
      {
        heading: "Ready to plan your kitchen?",
        paragraphs: [
          "Bring your wish list, your photos and the things that bother you about your kitchen today. We'll visit your home, talk through the layout, the island, cabinets and counters, and give you a free, honest estimate.",
        ],
      },
    ],
  },
  {
    slug: "bathroom-remodel-cost-georgia",
    seoTitle: "Bathroom Remodel Cost in Georgia",
    description:
      "What a bathroom remodel costs in Atlanta and Georgia: published 2025 and 2026 averages, what raises the price, how to save and what you get back at resale.",
    heading: ["What a bathroom remodel", "costs in Georgia."],
    title: "How much does a bathroom remodel cost in Georgia?",
    excerpt:
      "It's one of the questions homeowners look up most. Here are the published averages for Atlanta, what pushes the price up or down, and how to plan a budget that holds.",
    topic: "Bathroom cost",
    date: "2026-12-27T21:00:00-05:00",
    minutes: 3,
    image: { src: "/images/bathrooms/black-vanity-marble.jpg", alt: "Black double vanity with a lit mirror beside a marble walk-in shower" },
    keywords: [
      "bathroom remodel cost",
      "how much does a bathroom remodel cost",
      "average cost of bathroom remodel in Georgia",
      "bathroom remodel cost Atlanta",
      "small bathroom remodel cost",
      "walk-in shower cost",
      "bathroom remodel Canton GA",
    ],
    service: { href: "/services/bathroom-remodeling/", label: "Bathroom remodeling" },
    sections: [
      {
        paragraphs: [
          "In the Atlanta area, a standard remodel of a small bathroom averages about $25,300. That figure comes from the 2025 Cost vs. Value report, which prices the same project in cities across the country. A high-end bathroom averages close to $80,000.",
          "Your price could be lower or higher than either one. Below is what the published numbers say, what pushes a price up or down, and how to plan a budget that holds. These are market averages, not our prices. For your own bathroom, you need someone to come and look at it.",
        ],
      },
      {
        heading: "Average bathroom remodel cost in Atlanta",
        paragraphs: [
          "The Cost vs. Value report is published each year by Zonda and the Journal of Light Construction. Its 2025 averages for Atlanta are:",
        ],
        list: [
          "Midrange remodel of a small, 5-by-7-foot bathroom: $25,304.",
          "Universal design bathroom, made easier and safer to use at any age: $41,047.",
          "Upscale remodel with high-end finishes: $79,717.",
        ],
        image: { src: "/images/bathrooms/gold-fixture-shower.jpg", alt: "Walk-in shower with marble tile and brushed gold fixtures" },
      },
      {
        heading: "What homeowners really spend",
        paragraphs: [
          "Houzz asks homeowners what they paid. In its 2026 bathroom study, the middle figure nationwide was $15,000 for all bathroom projects, including the smaller ones. When the job included at least a new shower, it was $25,000. The top 10 percent of those bigger projects reached $70,000.",
          "That's why online averages look so far apart. A new vanity and a bathroom taken down to the studs both get called a \"bathroom remodel\".",
        ],
      },
      {
        heading: "What makes the price go up",
        paragraphs: [
          "A bathroom is a small room with a lot going on. It needs plumbing, wiring, waterproofing, tile and glass, often from several trades. These choices change the price most:",
        ],
        list: [
          "Moving the shower, tub or toilet. New drains mean opening the floor.",
          "The shower. Size, tile pattern, built-in niches and custom glass all add labor.",
          "The vanity and counter: stock or custom, one sink or two.",
          "Hidden damage. Rotted subfloor and old leaks only show up once the tile is off.",
          "Changing the size of the room or moving a wall.",
        ],
        image: { src: "/images/before-after/spa-bath-room-before.jpg", alt: "Bathroom stripped to the studs during a full remodel" },
      },
      {
        heading: "How to keep the cost down",
        paragraphs: [
          "You can save money without ending up with a bathroom you regret:",
        ],
        list: [
          "Keep the shower, sink and toilet where they are.",
          "Use simple, larger tile on most of the walls and one special tile in one place.",
          "Pick a standard-size vanity instead of a custom one.",
          "Choose everything before demolition, so nobody is waiting or changing their mind halfway through.",
          "Don't cut corners on waterproofing or ventilation. Fixing a leak later costs far more.",
        ],
      },
      {
        heading: "Shower or tub: does it change the price?",
        paragraphs: [
          "It can. Turning a tub into a walk-in shower usually means a new drain, new waterproofing, tile and glass. It's also one of the most popular changes: in the Houzz study, 49 percent of homeowners made their shower bigger, and 26 percent took out a tub.",
          "If it's the only tub in the house, think about who might buy the home one day. Many families want at least one.",
        ],
        image: { src: "/images/before-after/bath-shower-after.jpg", alt: "Finished bathroom with a freestanding tub and a walk-in shower" },
        more: { href: "/blog/bathroom-remodel-ideas-that-add-value/", label: "Bathroom ideas that add value" },
      },
      {
        heading: "Do you get the money back when you sell?",
        paragraphs: [
          "Some of it. In Atlanta, the Cost vs. Value report estimates that a midrange bathroom remodel adds about $19,600 to the sale price, or 77 percent of what it cost. An upscale one returns about 45 percent.",
          "So if you're selling soon, a clean, well-built, midrange bathroom makes the most sense. If you're staying, build the one you'll enjoy every morning.",
        ],
      },
      {
        heading: "How to set your budget",
        paragraphs: [
          "Start with the number you're comfortable spending, then hold back 10 to 20 percent of it for surprises behind the walls. If you don't need it, you can put it toward a nicer finish at the end.",
          "When estimates come in, check that they cover the same work: demolition, hauling, permits, tile, glass, fixtures and cleanup. The lowest price often leaves something out.",
        ],
        more: { href: "/blog/how-much-does-a-remodel-cost/", label: "How to compare estimates fairly" },
      },
      {
        heading: "Get a real number for your bathroom",
        paragraphs: [
          "Averages are good for planning, but they can't see your bathroom. We're a family crew based in Canton. We'll visit, listen to what you want and give you a free, honest estimate, with no pressure. Have a few photos of bathrooms you like ready, and tell us what bothers you most about yours.",
        ],
        more: { href: "/blog/planning-a-remodel-checklist/", label: "Remodel planning checklist" },
      },
    ],
  },
  {
    slug: "kitchen-remodel-cost-georgia",
    seoTitle: "Kitchen Remodel Cost in Georgia",
    description:
      "What a kitchen remodel costs in Atlanta and Georgia: published 2025 and 2026 averages, what raises the price, how to save and what you get back at resale.",
    heading: ["What a kitchen remodel", "costs in Georgia."],
    title: "How much does a kitchen remodel cost in Georgia?",
    excerpt:
      "A kitchen can cost $28,000 or $150,000, and both can be fair. Here are the published averages for Atlanta, what makes the difference, and where you can save.",
    topic: "Kitchen cost",
    date: "2026-12-27T21:30:00-05:00",
    minutes: 3,
    image: { src: "/images/kitchens/white-kitchen-pendants.jpg", alt: "White kitchen with a navy island, glass pendants, a black range hood and wall ovens" },
    keywords: [
      "kitchen remodel cost",
      "how much does a kitchen remodel cost",
      "average cost of kitchen remodel",
      "kitchen remodel cost Atlanta",
      "small kitchen remodel cost",
      "kitchen remodel cost Georgia",
      "kitchen cabinets cost",
    ],
    service: { href: "/services/kitchen-remodeling/", label: "Kitchen remodeling" },
    sections: [
      {
        paragraphs: [
          "In the Atlanta area, updating a kitchen while keeping its cabinet boxes averages about $28,400. A full midrange remodel averages about $79,600, and a high-end one about $157,700. Those figures come from the 2025 Cost vs. Value report, which prices the same projects in cities across the country.",
          "These are market averages, not our prices. Your kitchen could cost less or more, depending on its size, its layout and what you choose. Here's what makes the difference.",
        ],
      },
      {
        heading: "Average kitchen remodel cost in Atlanta",
        paragraphs: [
          "The Cost vs. Value report is published by Zonda and the Journal of Light Construction. Its 2025 averages for Atlanta are:",
        ],
        list: [
          "Minor remodel, $28,359. The cabinet boxes stay in a 200-square-foot kitchen and get new doors, drawer fronts and hardware, plus new counters, sink, faucet, flooring, range and refrigerator.",
          "Major midrange remodel: $79,591.",
          "Major upscale remodel: $157,713.",
        ],
        image: { src: "/images/kitchens/walnut-waterfall-island.jpg", alt: "Walnut kitchen with a marble-look waterfall island and wide plank floors" },
      },
      {
        heading: "What homeowners really spend",
        paragraphs: [
          "Houzz asks homeowners what they paid. In its 2026 study, the middle figure nationwide was $24,000 for all kitchen projects. Major remodels had a middle figure of $55,000, and minor ones $20,000.",
          "Size matters too. For a major remodel, the middle figure was $75,000 in larger kitchens and $46,000 in smaller ones.",
        ],
      },
      {
        heading: "What makes the price go up",
        paragraphs: [
          "Most of the difference between two kitchens comes down to a few choices:",
        ],
        list: [
          "Cabinets. They're usually the biggest share. Stock costs the least, then semi-custom, then fully custom.",
          "Layout. Moving the sink, range or gas line means opening walls and floors.",
          "Walls. Taking one out can mean a new beam and an engineer's plan.",
          "Counters. Laminate costs less than quartz or natural stone, and a waterfall edge uses more material.",
          "Appliances. Check whether an estimate includes them. Many don't.",
          "Old wiring and plumbing. Some older homes need upgrades before the new kitchen can go in.",
        ],
        image: { src: "/images/kitchens/black-shaker-kitchen.jpg", alt: "Black shaker cabinets with a white tile backsplash, wood shelves and under-cabinet lights" },
      },
      {
        heading: "How to keep the cost down",
        paragraphs: [
          "You can bring the price down and still get a kitchen you love:",
        ],
        list: [
          "Keep the sink, range and refrigerator where they are.",
          "If your cabinet boxes are solid, paint them or replace only the doors.",
          "Spend on what you touch every day, like drawers, the faucet and counters.",
          "Use a simple backsplash tile and let one feature stand out.",
          "Choose materials before work starts, so nothing has to be reordered or redone.",
        ],
        more: { href: "/blog/kitchen-remodel-ideas-guide/", label: "Kitchen layout, island and cabinet ideas" },
      },
      {
        heading: "Do you get the money back when you sell?",
        paragraphs: [
          "The smaller project does best. In Atlanta, the Cost vs. Value report estimates that a minor kitchen remodel adds about $31,700 to the sale price, or 112 percent of what it cost. A major midrange remodel returns about 53 percent, and an upscale one about 36 percent.",
          "If you're selling soon, a fresh, simple update is usually the smarter move. If you're staying, a full remodel is about how you'll cook, eat and gather for years, not only about resale.",
        ],
      },
      {
        heading: "How to set your budget",
        paragraphs: [
          "Pick a total you're comfortable with, then hold back 10 to 20 percent of it for surprises behind the walls. Decide early whether appliances come out of the same budget.",
          "When you compare estimates, look at the cabinet line first. If one price is much lower, the cabinets or a too-small allowance are often the reason.",
        ],
        more: { href: "/blog/how-much-does-a-remodel-cost/", label: "How to compare estimates fairly" },
      },
      {
        heading: "Get a real number for your kitchen",
        paragraphs: [
          "An average can't see your kitchen, but we can. We're a family crew based in Canton. We'll visit, measure, listen to how you use the room and give you a free, honest estimate, with no pressure.",
        ],
        more: { href: "/blog/how-long-does-a-remodel-take/", label: "How long a remodel takes" },
      },
    ],
  },
  {
    slug: "walk-in-shower-ideas",
    seoTitle: "Walk-In Shower Ideas and Sizes",
    description:
      "Walk-in shower ideas from real Georgia bathrooms: with a bench, without a door, for small bathrooms, plus the sizes, tile and drains that work.",
    heading: ["Walk-in shower ideas", "that really work."],
    title: "Walk-in shower ideas: benches, no-door designs and the right size",
    excerpt:
      "With a bench, without a door, or squeezed into a small bathroom: walk-in shower ideas that look good and work every day, with photos from our own projects.",
    topic: "Bathroom ideas",
    date: "2026-12-27T22:00:00-05:00",
    minutes: 4,
    image: { src: "/images/bathrooms/walk-in-shower.jpg", alt: "Large gray tile walk-in shower with no door, a bench, half walls and two black shower heads" },
    keywords: [
      "walk in shower ideas",
      "walk in shower with bench",
      "walk in shower without door",
      "walk in shower sizes",
      "walk in shower ideas for small bathrooms",
      "curbless shower",
      "walk in shower tile ideas",
    ],
    service: { href: "/services/bathroom-remodeling/", label: "Bathroom remodeling" },
    sections: [
      {
        paragraphs: [
          "A walk-in shower makes a bathroom feel bigger, and it's easier to step into than a tub. It's also where many homeowners put their money: in the 2026 Houzz bathroom study, 49 percent of people renovating a bathroom made their shower bigger.",
          "The photos here are from our own projects. These are the ideas people look for most, and what to know before you choose.",
        ],
      },
      {
        heading: "1. How big should a walk-in shower be?",
        paragraphs: [
          "Bigger than the minimum. These are the numbers to know:",
        ],
        list: [
          "30 by 30 inches is the smallest size the model building code allows. Most adults find it tight.",
          "36 by 36 inches is the smallest comfortable size for one person, according to the National Kitchen and Bath Association.",
          "60 inches long is about the length of a standard tub, so a shower often fits where the tub was.",
          "If you want a bench or no door, plan for more room than that.",
        ],
      },
      {
        heading: "2. A shower without a door",
        paragraphs: [
          "No door means no glass door to clean and nothing to swing open. The shower at the top of this page works this way: half walls on both sides, with an open entry between them.",
          "It needs space and planning. Point the shower heads away from the opening, slope the floor toward the drain, and expect it to feel a little cooler than a closed shower. In a small bathroom, one fixed glass panel gives a similar look and stops more of the spray.",
        ],
      },
      {
        heading: "3. A built-in bench",
        paragraphs: [
          "A bench is a place to sit, shave your legs or set things down, and it helps a lot if standing gets tiring. A common guideline is 17 to 19 inches high and at least 15 inches deep. The top should slope slightly so water runs off.",
          "Short on space? Try a corner seat or a fold-down one. If you may want grab bars one day, ask for solid blocking inside the walls now. It's easy to add while they're open.",
        ],
      },
      {
        heading: "4. Curbless or low curb",
        paragraphs: [
          "A curbless shower has no step at all, so it's the easiest to walk or roll into. The floor has to be built for it: the shower area sits lower or the floor around it is raised, and the waterproofing reaches further into the room. A concrete slab takes more work than a wood-framed floor.",
          "A low curb is simpler to build and still easy to step over for most people.",
        ],
      },
      {
        heading: "5. Ideas for a small bathroom",
        paragraphs: [
          "A small room can still have a great shower:",
        ],
        list: [
          "Use clear glass instead of a curtain, so you see the whole room.",
          "Carry the same floor tile into the shower, in a smaller size or with more grip if needed.",
          "Choose a sliding door or a fixed panel if a swinging door would hit the toilet or vanity.",
          "Build niches into the wall instead of hanging shelves.",
          "Run the wall tile up to the ceiling to make the room feel taller.",
        ],
      },
      {
        heading: "6. Tile that looks good and cleans easily",
        paragraphs: [
          "Large wall tile means fewer grout lines to scrub. On the floor, small tile is better: it follows the slope to the drain, and the extra grout gives your feet more grip.",
          "For contrast, pick one feature. In the shower below, dark tile frames a light marble-look strip with built-in shelves, and brushed gold fixtures finish it.",
        ],
        image: { src: "/images/bathrooms/gold-fixture-shower.jpg", alt: "Walk-in shower with dark and marble-look tile, built-in niches and brushed gold fixtures" },
      },
      {
        heading: "7. Keep the tub too",
        paragraphs: [
          "If you have the room, you don't have to choose. A freestanding tub can sit next to the shower, or inside the same glass wet room. If it's the only tub in the house, think twice before you remove it, because many families want one.",
        ],
        image: { src: "/images/before-after/spa-bath-room-after.jpg", alt: "Glass wet room with a freestanding tub and shower beside a walnut double vanity" },
      },
      {
        heading: "What matters most is behind the tile",
        paragraphs: [
          "Tile and grout aren't waterproof on their own. The layer behind them is what keeps your walls and floor dry, so ask any contractor how they waterproof a shower and how they test it before the tile goes on. Add a good exhaust fan and the room will stay fresh for years.",
        ],
        more: { href: "/blog/bathroom-remodel-cost-georgia/", label: "What a bathroom remodel costs in Georgia" },
      },
      {
        heading: "Planning your shower",
        paragraphs: [
          "Save a few photos of showers you like and measure the space you have now. We'll come to your home, tell you honestly what fits, and give you a free estimate.",
        ],
        more: { href: "/blog/planning-a-remodel-checklist/", label: "Remodel planning checklist" },
      },
    ],
  },
];

export const postUrl = (p: BlogPost) => `/blog/${p.slug}/`;

/** Dates are "yyyy-mm-dd" or a full ISO time ("2026-12-18T14:00:00-05:00"); shown as Georgia's date. */
export const formatDate = (iso: string) =>
  new Date(iso.includes("T") ? iso : `${iso}T12:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "America/New_York",
  });
