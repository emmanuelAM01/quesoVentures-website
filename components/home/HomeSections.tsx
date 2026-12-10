import Link from "next/link";
import LavaLamp from "components/LavaLamp";
import Reveal from "components/Reveal";
import ArrowMark, { arrowTone } from "components/ArrowMark";
import SignUpButton from "components/SignUpButton";
import { CATALOG, HOME, PRICES } from "copy/home";
import HeroSearch from "components/home/HeroSearch";
import WebsiteChart from "components/home/WebsiteChart";
import { SERIES } from "components/home/series";
import { houseGradient } from "components/livery";
import { formatGrowth } from "components/formatGrowth";
import type { ReportCard } from "lib/reportCard";

/**
 * The home, as the company's front page: what this is and the one way in,
 * Start for free with the way to the catalog under it, the report card, who
 * is behind it, and the close. The catalog lives on its own page (/tools).
 *
 * Every word is in copy/home.ts.
 */

/** What this is, in one line, and the one way in. The phone beside it is the picture. */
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
            <p className="mt-8 text-2xl font-light leading-snug tracking-tight text-white/85 sm:text-3xl">{HOME.hero.sub}</p>
            <div className="mt-10">
              <SignUpButton from="hero" tone="dark" label={HOME.hero.button} />
            </div>
          </div>
          <HeroSearch names={HOME.sampleBusinesses} />
        </div>
      </div>
    </section>
  );
}

/** Start for free, then the banner to the catalog for the owner who already knows. */
export function StartFree() {
  const f = HOME.free;
  return (
    <>
      <section id="start" className="scroll-mt-20 container mx-auto px-4 py-28 sm:py-36">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="text-5xl font-extralight leading-[1.02] tracking-tight text-lightText sm:text-6xl dark:text-darkText">{f.heading}</h2>
            <span aria-hidden className="mt-8 block h-1 w-24 rounded-full" style={{ backgroundImage: houseGradient() }} />
          </Reveal>
          <div className="mt-14 rounded-[2rem] border border-lightText/10 bg-white/60 p-8 sm:p-10 dark:border-darkText/10 dark:bg-white/[0.03]">
            <ul className="grid gap-6 text-lg font-light text-lightTextMuted md:grid-cols-3 md:gap-10 dark:text-darkTextMuted">
              {f.points.map((point) => (
                <Point key={point}>{point}</Point>
              ))}
            </ul>
            <div className="mt-10">
              <SignUpButton from="get_started" size="lg" label={f.button} />
            </div>
          </div>
        </div>
      </section>

      <Link href="/tools" className="group block" style={{ backgroundImage: houseGradient("to left") }}>
        <div className="container mx-auto px-4">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:py-12">
            <p className="max-w-3xl text-2xl font-light leading-tight tracking-tight text-[#0B0D12] sm:text-4xl">{HOME.catalogBanner.line}</p>
            <span className="inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-[#0B0D12] px-6 py-3.5 text-base font-semibold text-white transition-transform group-hover:translate-x-1 sm:self-auto">
              {HOME.catalogBanner.link}
              <span aria-hidden>→</span>
            </span>
          </div>
        </div>
      </Link>
    </>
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
 * The proof, live: the average website client's numbers off the Report Card.
 * With no card (the portal is down, or no PORTAL_URL) it keeps its heading and
 * links and shows no figures, rather than inventing any.
 */
export function ProofBand({ card }: { card: ReportCard | null }) {
  const r = HOME.reportCard;
  const all = card?.groups.find((g) => g.slug === "all") ?? card?.groups[0];
  const metrics = all?.metrics ?? {};
  const figures = SERIES.map((m) => ({ ...m, figure: metrics[m.key] })).filter((m) => m.figure);

  return (
    <section data-dark-section className="relative overflow-hidden bg-[#0B0D12]">
      <div className="container relative mx-auto px-4 py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-4xl font-extralight leading-[1.04] tracking-tight text-white sm:text-5xl">{r.title}</h2>
            <p className="mt-6 text-lg font-light text-white/60">{r.subtitle}</p>
            <span aria-hidden className="mt-8 block h-1 w-24 rounded-full" style={{ backgroundImage: houseGradient() }} />
            {figures.length > 0 && (
              <>
                <p className="mt-10 text-base font-light text-white/45">{r.note}</p>
                <dl className="mt-4 space-y-5">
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
              </>
            )}
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
              <Link href="/report-card" className={arrowTone("dark")}>
                <ArrowMark tone="dark" size="sm" label={r.reportLink} />
              </Link>
              <Link href="/tools/website" className={arrowTone("dark")}>
                <ArrowMark tone="dark" size="sm" label={r.websiteLink} />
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

/** The catalog page's band under the tools: all of it, the Queso Plan. */
export function QuesoPlanBand() {
  const p = CATALOG.plan;
  return (
    <section data-dark-section className="relative overflow-hidden bg-[#0B0D12]">
      <span aria-hidden className="absolute inset-x-0 top-0 h-1" style={{ backgroundImage: houseGradient() }} />
      <div className="container relative mx-auto px-4 py-24 sm:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <h2 className="text-4xl font-extralight leading-[1.04] tracking-tight text-white sm:text-5xl">{p.name}</h2>
            <p className="mt-8 text-5xl font-extralight tabular-nums tracking-tight text-white">
              ${PRICES.plan} <span className="text-2xl text-white/60">{p.perMonth}</span>
            </p>
          </div>
          <div>
            <ul className="space-y-3 text-lg font-light text-white/80">
              {p.points.map((point) => (
                <Point key={point} dark>
                  {point}
                </Point>
              ))}
            </ul>
            <p className="mt-6 text-base font-light text-white/55">{p.smallPrint}</p>
            <div className="mt-9">
              <SignUpButton from="tools" tone="dark" label={p.button} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
