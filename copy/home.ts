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
  quesoSeo: 200,
};

export const HOME = {
  /** The browser tab and Google's blue link. */
  title: "Queso Ventures | AI for Small Businesses, from Houston, TX",
  /** Google's grey line under the title. */
  description:
    "AI that runs the busy work, so you can run the business. Answer every call, bring regulars back, get found on Google and in AI answers. Start free.",

  /** The button in the top bar, on every page. */
  headerButton: "Start free",

  /** The top of the homepage, drawn as a magazine cover. */
  cover: {
    /** The big name across the top. */
    masthead: "Queso",
    mastheadSmall: "Ventures",
    headline: "AI that runs the busy work, so you can run the business.",
    button: "Get started for free",
    /** The round sticker on the phone. Not a button. Two short lines. */
    sticker: ["Start", "for $0"],
    /** The stories down the side of the cover. A short bold start, then the rest. */
    coverLines: [
      { bold: "Psychics", rest: "I go into psychics and they give ME money." },
      { bold: "Barbershops", rest: "Same with barbershops." },
    ],
    /** The strip along the bottom of the cover, like the corner of a magazine. */
    issue: "Issue 01 · Winter 2026 · Houston, TX",
    price: "$0.00",
  },

  /**
   * The businesses whose names type into the phone on the cover. Made up,
   * one per trade. Mostly trades, plus a few for fun.
   */
  sampleBusinesses: [
    "Bob's Roofing",
    "Lone Star Plumbing",
    "Westside Auto",
    "Fresh Fade Barbershop",
    "Bayou City Electric",
    "Madame Rosa Psychic",
    "Gulf Coast AC & Heating",
    "Glazed Donut Co",
    "Big Tex Wraps",
    "Taco Loco Truck",
  ],

  /** Right under the cover. */
  free: {
    heading: "Start for free.",
    points: [
      "A free business audit. Where you show up on Google, on Maps and in AI answers.",
      "Queso Forms. Quote requests, sign ups, anything. Every answer lands in one inbox.",
      "No card needed.",
    ],
    button: "Get started for free",
  },

  /** The banner under Start for free. Goes to the catalog page. */
  catalogBanner: {
    line: "Heard of us before and know what you want?",
    link: "Visit the catalog",
  },

  /** The proof: the Report Card's numbers, live. */
  reportCard: {
    title: "Here is the report card I'm actually proud to show.",
    subtitle: "Since you are probably wondering, here is some data.",
    /** Small line above the numbers. Only shows when there are numbers. */
    note: "The average Queso Ventures website client.",
    websiteLink: "The Website",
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
  description: "Every Queso Ventures tool, one at a time. Pick the one you need, or get all of it with the Queso Plan.",
  /** The big line at the top of the tools. */
  heading: "What do you need?",

  /** The band under the tools. */
  plan: {
    name: "Or all of it. The Queso Plan.",
    perMonth: "/ month",
    points: [
      "Your website, built for you.",
      "Queso SEO, so you show up on Google, on Maps and in AI answers.",
      "Website Chat, answering your customers day and night.",
      "Queso Organizer, every customer and job in one place.",
      "AI replies on every form.",
    ],
    smallPrint: `No contract. If you stop the plan, keep your website up for $${PRICES.hosting} a month, or $${PRICES.quesoSeo} with Queso SEO.`,
    button: "Start with the plan",
  },
};
