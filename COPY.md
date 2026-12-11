# Where every word lives

Change the words in the file on the right. Keep the quotes and commas; change what is between the quotes.
House rules: no dashes of any kind, no exclamation points, no emojis, short statements.

| What you see | File | What to look for |
|---|---|---|
| **Homepage**: headline, the sample businesses in the phone, Join the Queso Network (`network`), the catalog banner, the report card title and subtitle, founder line, the top bar button | `copy/home.ts` | `HOME`, top to bottom, in page order |
| **Catalog page** (/tools): heading, the goal buttons, the set cards, Not on the list, the Queso Essentials band | `copy/home.ts` | `CATALOG` |
| Prices ($500 Queso Essentials, $50 hosting) | `copy/home.ts` | `PRICES` at the top |
| Every tool: names, one-liners, points, questions, prices | `components/catalog.ts` | `PRODUCTS` (one block per tool) |
| The goals (Get found online, Get people calling...) and their lines | `components/catalog.ts` | `OUTCOMES` |
| The sets: their lines and prices | `components/catalog.ts` | `PACKS` |
| The close at the bottom of most pages ("What's on your mind?") | `components/siteCopy.ts` | `audit:` |
| Shared sections on city and industry pages | `components/siteCopy.ts` | the rest of the file |
| Old pricing lines used on some pages | `components/pricingCopy.ts` | `PRICING` |
| About page: page title, the 4 cards, the story by year | `app/about/page.tsx` | `TITLE`, `what`, `why` |
| The Queso Revenue System page | `app/tools/queso-revenue-system/page.tsx` | |
| Report Card page | `app/report-card/page.tsx` | |
| Contact page | `app/contact/page.tsx` | |
| Cohort page (/cohort): heading, line, the waitlist form | `copy/cohort.ts` | `COHORT` |
| Footer links | `components/Footer.tsx` | the list near the top |
| Top bar links | `components/Header.tsx` | `NAV` |
| Terms of service, privacy | `app/terms/page.tsx`, `app/privacy/page.tsx` | |

Prices are also in the portal (portal repo, `packages/products/src/index.ts`), which is what customers are billed.
Change both, or the website and the checkout will disagree.
