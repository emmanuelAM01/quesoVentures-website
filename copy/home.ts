/**
 * Every word on the homepage and the catalog page, in one place. Change the
 * text here; the pages pick it up. Nothing below needs any code knowledge:
 * keep the quotes and the commas, change what is between the quotes.
 *
 * House rules (START_HERE.md): no dashes of any kind, no exclamation points,
 * no emojis, short statements.
 *
 * Where everything else lives: COPY.md at the top of the repo.
 */

/** The prices on the site. The portal's own copy of these is in the portal repo, packages/products. */
export const PRICES = {
  plan: 500,
  /** After the plan: keep the site up as it is. */
  hosting: 50,
  /** After the plan: keep the site up and keep it getting worked on. */
  quesoSeo: 300,
};

export const HOME = {
  /** The browser tab and Google's blue link. */
  title: "Queso Ventures | AI for Small Businesses, started in Houston, TX",
  /** Google's grey line under the title. */
  description:
    "AI that runs the busy work, so you can run the business. Answer every call, bring regulars back, get found on Google and in AI answers. Start free.",

  /** The button in the top bar, on every page. */
  headerButton: "Start free",

  hero: {
    headline: "AI that runs the busy work, so you can run the business.",
    sub: "Pick what your business needs and watch it work for you.",
    button: "Get started for free",
  },

  /**
   * The businesses whose names type into the phone in the hero. Made up,
   * one per trade. Mostly trades, plus a few for fun.
   */
  sampleBusinesses: [
    "Rob's Roofing",
    "Guyy Floors",
    "Rip Stars",
    "Duke's Carpet and Restoration",
    "Lone Star Plumbing",
    "Westside Auto",
    "Fresh Fade Barbershop",
    "Bayou City Electric",
    "City Center Psychic",
    "Gulf Coast AC & Heating",
    "Snowman Donuts",
    "Big Tex Wraps",
    "Too Spicy Taco Truck",
    "Advanced RV",
    "8th Ave Dentist",
    "Smart Kids Daycare",
    "Elite Events Venue",
    "ECU HVAC"

  ],

  /** Right under the hero. The tool names scrolling beside it come from components/catalog.ts. */
  network: {
    heading: "Join the Queso Network. It's free.",
    line: "Get in, look around, and see what all the awesomeness is about.",
    button: "Get started for free",
    /** The small line under the button. */
    smallPrint: "No card needed. Your first business audit is on us.",
  },

  /** The banner under Start for free. Goes to the catalog page. */
  catalogBanner: {
    line: "Want to go shopping?",
    link: "Visit the catalog",
  },

  /** The proof: the Report Card's numbers, live. */
  reportCard: {
    title: "A report card I'm willing to show.",
    subtitle: "The proof is in the numbers.",
    /** Small line above the numbers. Only shows when there are numbers. */
    note: "Let's talk websites first.",
    reportLink: "The full Report Card",
  },

  /** The founder line near the bottom. */
  founder: {
    line: "Industry-trained software engineer, working for the businesses that rarely get one.",
    link: "Meet the founder",
  },

  /** The full screen close at the bottom. Shared with other pages: components/siteCopy.ts (audit). */
};

/** The catalog page (/tools). The tools themselves are in components/catalog.ts. */
export const CATALOG = {
  title: "The Catalog | Queso Ventures",
  description: "Every Queso Ventures tool, by what it gets you. Pick one, get a set, or get all of it with the Queso Essentials.",
  heading: "What do you need?",
  line: "Pick what you want more of. Every tool runs on its own.",
  /** The first button in the row of goals. */
  everything: "Everything",
  /** The card in each goal that has every tool in it together. */
  bundle: {
    together: "together",
    button: "Get the set",
  },
  /** What each tool card says on hover and for its button. */
  toolButton: "See it",
  /** The last card. */
  notListed: {
    heading: "Not on the list yet?",
    line: "Ever found yourself doing a task on autopilot at work?",
    button: "If so, tell me",
  },

  /** The band under the tools. */
  plan: {
    /** Centred on top of the card. */
    lead: "The Most Popular",
    name: "The Queso Essentials.",
    perMonth: "/ month",
    points: [
      "A website that is built to work for you (no templates)",
      "Queso SEO, so you show up on Google and on AI (basically everywhere online).",
      "Personalized AI, tailored to your business, to answer all your customer's questions online.",
      "Queso Organizer, a place to organize everything.",
      "Suggested AI replies for every customer inquiry.",
    ],
    smallPrint: `No contract. If you stop the plan, keep your website up for small monthly fee.`,
    button: "Start with The Queso Essentials",
  },
};
