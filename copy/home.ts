/**
 * Every word on the homepage, in one place. Change the text here; the page
 * picks it up. Nothing below needs any code knowledge: keep the quotes and
 * the commas, change what is between the quotes.
 *
 * House rules (START_HERE.md): no dashes of any kind, no exclamation points,
 * no emojis, short statements.
 *
 * Where everything else lives: COPY.md at the top of the repo.
 */

/** The prices on the homepage. The portal's own copy of these is in the portal repo, packages/products. */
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

  hero: {
    headline: "AI that runs the busy work, so you can run the business.",
    sub: "Pick what your business needs and watch it work for you.",
    button: "Get started for free",
    plansLink: "Plans",
    toolsLink: "Every tool",
  },

  start: {
    heading: "Start free. Add what you need.",

    free: {
      name: "Free",
      price: "$0",
      points: [
        "A free business audit. Where you show up on Google, on Maps and in AI answers.",
        "Queso Forms. Quote requests, sign ups, anything. Every answer lands in one inbox.",
        "No card needed.",
      ],
      button: "Get started for free",
    },

    plan: {
      name: "The Queso plan",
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

    /** The bundles under the two cards. Their names, lines and prices are in components/catalog.ts (PACKS). */
    bundlesHeading: "Or the one thing you need most",
    bundleButton: "See it",
  },

  /** The founder line near the bottom. */
  founder: {
    line: "Industry-trained software engineer, working for the businesses that rarely get one.",
    link: "Meet the founder",
  },

  /** The full screen close at the bottom. Shared with other pages: components/siteCopy.ts (audit). */
};
