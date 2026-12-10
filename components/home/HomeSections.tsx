import Link from "next/link";
import LavaLamp from "components/LavaLamp";
import Reveal from "components/Reveal";
import ArrowMark, { arrowTone } from "components/ArrowMark";
import GetIt from "components/tools/GetIt";
import SignUpButton from "components/SignUpButton";
import { OUTCOMES, PACKS, packContents, priceLabel } from "components/catalog";
import { HOME, PRICES } from "copy/home";
import HeroSearch from "components/home/HeroSearch";
import WebsiteChart from "components/home/WebsiteChart";
import { SERIES } from "components/home/series";
import { houseGradient } from "components/livery";
import { formatGrowth } from "components/formatGrowth";
import type { ReportCard } from "lib/reportCard";

/**
 * The home, as the company's front page (rebuilt 2026-12-10, minimal, in the
 * About page's voice): what this is and the one way in, where to start (free,
 * the Queso plan, the bundles), every tool (ToolDeck), who is behind it, and
 * the close. Websites are one tool among many now, not the headline.
 */

/**
 * What this is, in one line (his pick, 2026-12-10), and the one way in.
 * The search beside it is the picture: one business, many tools at work.
 */
export function CompanyHero() {
  return (
    <section data-dark-section className="relative -mt-[76px] flex min-h-[100svh] items-center overflow-hidden bg-[#0B0D12] pt-[76px]">
      <LavaLamp scrim={0.55} />
      <div className="container relative mx-auto px-4 pb-20 pt-16 sm:pt-24">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h1 className="text-5xl font-extralight leading-[0.98] tracking-tight text-balance text-white sm:text-6xl xl:text-7xl">
              {HOME.hero.headline}
            </h1>
            <span aria-hidden className="mt-8 block h-1 w-24 rounded-full" style={{ backgroundImage: houseGradient() }} />
            <p className="mt-8 text-2xl font-light leading-snug tracking-tight text-white/85 sm:text-3xl">
              {HOME.hero.sub}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
              <SignUpButton from="hero" tone="dark" label={HOME.hero.button} />
              <Link href="/#start" className={arrowTone("dark")}>
                <ArrowMark tone="dark" size="sm" label={HOME.hero.plansLink} />
              </Link>
              <Link href="/#tools" className={arrowTone("dark")}>
                <ArrowMark tone="dark" size="sm" label={HOME.hero.toolsLink} />
              </Link>
            </div>
          </div>
          <HeroSearch />
        </div>
      </div>
    </section>
  );
}

/**
 * Where to start, three ways, then the bundles. Free first, because that is
 * the button everywhere; the Queso plan next, because it is the whole thing;
 * the bundles under them for an owner who knows the one result they want.
 * The full catalog is the next section (ToolDeck).
 */
export function StartHere() {
  return (
    <section id="start" className="scroll-mt-20 container mx-auto px-4 py-28 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="text-5xl font-extralight leading-[1.02] tracking-tight text-lightText sm:text-6xl dark:text-darkText">
            {HOME.start.heading}
          </h2>
          <span aria-hidden className="mt-8 block h-1 w-24 rounded-full" style={{ backgroundImage: houseGradient() }} />
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <div className="flex flex-col rounded-[2rem] border border-lightText/10 bg-white/60 p-8 sm:p-10 dark:border-darkText/10 dark:bg-white/[0.03]">
            <p className="text-3xl font-light tracking-tight text-lightText dark:text-darkText">{HOME.start.free.name}</p>
            <p className="mt-3 text-4xl font-extralight tabular-nums tracking-tight text-lightText dark:text-darkText">{HOME.start.free.price}</p>
            <ul className="mb-10 mt-8 space-y-3 text-lg font-light text-lightTextMuted dark:text-darkTextMuted">
              {HOME.start.free.points.map((point) => (
                <Point key={point}>{point}</Point>
              ))}
            </ul>
            <div className="mt-auto">
              <SignUpButton from="get_started" size="lg" label={HOME.start.free.button} />
            </div>
          </div>

          <div className="relative flex flex-col overflow-hidden rounded-[2rem] bg-[#0B0D12] p-8 sm:p-10">
            <span aria-hidden className="absolute inset-x-0 top-0 h-1" style={{ backgroundImage: houseGradient() }} />
            <div className="relative flex flex-1 flex-col">
              <p className="text-3xl font-light tracking-tight text-white">{HOME.start.plan.name}</p>
              <p className="mt-3 text-4xl font-extralight tabular-nums tracking-tight text-white">
                ${PRICES.plan} <span className="text-xl text-white/60">{HOME.start.plan.perMonth}</span>
              </p>
              <ul className="mb-6 mt-8 space-y-3 text-lg font-light text-white/80">
                {HOME.start.plan.points.map((point) => (
                  <Point key={point} dark>
                    {point}
                  </Point>
                ))}
              </ul>
              <p className="mb-10 text-base font-light text-white/55">{HOME.start.plan.smallPrint}</p>
              <div className="mt-auto">
                <SignUpButton from="get_started" tone="dark" label={HOME.start.plan.button} />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h3 className="text-3xl font-extralight tracking-tight text-lightText sm:text-4xl dark:text-darkText">{HOME.start.bundlesHeading}</h3>
          <div className="mt-8 border-t border-lightText/10 dark:border-darkText/10">
            {PACKS.map((pack) => {
              const outcome = OUTCOMES.find((o) => o.key === pack.outcome)!;
              return (
                <div
                  key={pack.key}
                  className="grid gap-4 border-b border-lightText/10 py-7 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-10 dark:border-darkText/10"
                >
                  <div>
                    <p className="flex items-center gap-3 text-2xl font-light tracking-tight text-lightText dark:text-darkText">
                      <span aria-hidden className="h-[3px] w-6 shrink-0 rounded-full" style={{ backgroundColor: outcome.accent }} />
                      {outcome.label}
                    </p>
                    <p className="mt-2 max-w-2xl text-lg font-light text-lightTextMuted dark:text-darkTextMuted">{pack.line}</p>
                    <p className="mt-1 text-base font-light text-lightTextMuted/80 dark:text-darkTextMuted/80">{packContents(pack)}</p>
                  </div>
                  <div className="flex items-center gap-6 sm:justify-end">
                    <span className="text-xl font-light tabular-nums text-lightText dark:text-darkText">{priceLabel(pack)}</span>
                    <GetIt orderKey={`pack:${pack.key}`} label={HOME.start.bundleButton} from="get_started" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Point({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <li className="flex gap-3">
      <span
        aria-hidden
        className={`mt-[0.7em] h-[3px] w-3 shrink-0 rounded-full ${dark ? "bg-white/50" : "bg-lightText/30 dark:bg-darkText/30"}`}
      />
      <span>{children}</span>
    </li>
  );
}

/**
 * Proof, live, and labelled as what it is: the Website's numbers, the
 * average client's three lines off the Report Card. With no card (the portal
 * is down, or no PORTAL_URL) the band keeps its heading and links and shows
 * no figures, rather than inventing any.
 */
export function ProofBand({ card }: { card: ReportCard | null }) {
  const all = card?.groups.find((g) => g.slug === "all") ?? card?.groups[0];
  const metrics = all?.metrics ?? {};
  const figures = SERIES.map((m) => ({ ...m, figure: metrics[m.key] })).filter((m) => m.figure);
  // Months still ahead this year are projected; in December there are none.
  const projected = figures.some((m) => m.figure?.line.some((p) => p.projected));

  return (
    <section data-dark-section className="relative overflow-hidden bg-[#0B0D12]">
      <div className="container relative mx-auto px-4 py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-5xl font-extralight leading-[1.02] tracking-tight text-white sm:text-6xl">
              Let's talk websites
            </h2>
            {figures.length > 0 && (
              <p className="mt-6 text-lg font-light text-white/55">
                The average Queso Ventures website client growth.
              </p>
            )}
            <span aria-hidden className="mt-8 block h-1 w-24 rounded-full" style={{ backgroundImage: houseGradient() }} />
            {figures.length > 0 && (
              <dl className="mt-10 space-y-5">
                {figures.map((m) => (
                  <div key={m.key} className="flex items-baseline justify-between gap-6 border-b border-white/10 pb-4">
                    <dt className="flex items-center gap-3 text-lg font-light text-white/70">
                      <span aria-hidden className="h-[3px] w-5 rounded-full" style={{ backgroundColor: m.color }} />
                      {m.label}
                    </dt>
                    <dd className="text-4xl font-extralight tabular-nums tracking-tight text-white">{formatGrowth(m.figure!.growth)}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
              <Link href="/tools/website" className={arrowTone("dark")}>
                <ArrowMark tone="dark" size="sm" label="The Website" />
              </Link>
              <Link href="/report-card" className={arrowTone("dark")}>
                <ArrowMark tone="dark" size="sm" label="The Report Card" />
              </Link>
            </div>
          </div>
          {figures.length > 0 && <WebsiteChart figures={metrics} />}
        </div>
      </div>
    </section>
  );
}

/** Who is behind it. His line from the old home, word for word. */
export function FounderLine() {
  return (
    <section className="container mx-auto px-4 py-28 sm:py-36">
      <Reveal className="mx-auto max-w-4xl text-center">
        <p className="text-3xl font-light leading-tight tracking-tight text-balance text-lightText sm:text-4xl md:text-5xl dark:text-darkText">
          {HOME.founder.line}
        </p>
        <span aria-hidden className="mx-auto mt-9 block h-1 w-24 rounded-full" style={{ backgroundImage: houseGradient() }} />
        <Link href="/about" className={`${arrowTone("light")} mt-10`}>
          <ArrowMark label={HOME.founder.link} />
        </Link>
      </Reveal>
    </section>
  );
}
