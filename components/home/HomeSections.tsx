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
import { PRODUCTS } from "components/catalog";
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
    <section className="relative -mt-[76px] flex min-h-[100svh] items-center overflow-hidden bg-lightBG pt-[76px] dark:bg-[#0B0D12]">
      <LavaLamp scrim={0.55} themed />
      <div className="container relative mx-auto px-4 pb-20 pt-16 sm:pt-24">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h1 className="text-5xl font-extralight leading-[0.98] tracking-tight text-balance text-lightText sm:text-6xl xl:text-7xl dark:text-white">
              {HOME.hero.headline}
            </h1>
            <span aria-hidden className="mt-8 block h-1 w-24 rounded-full" style={{ backgroundImage: houseGradient() }} />
            <p className="mt-8 text-2xl font-light leading-snug tracking-tight text-lightText/80 sm:text-3xl dark:text-white/85">{HOME.hero.sub}</p>
            <div className="mt-10">
              <SignUpButton from="hero" label={HOME.hero.button} />
            </div>
          </div>
          <HeroSearch names={HOME.sampleBusinesses} />
        </div>
      </div>
    </section>
  );
}

/**
 * Join the network: the free account sold as access, not as a list of
 * freebies (his call, 2026-12-10). Beside it, every tool sliding past in its
 * own colour, which is the picture of what is inside. Then the banner to the
 * catalog for the owner who already knows.
 */
export function StartFree() {
  const n = HOME.network;
  const third = Math.ceil(PRODUCTS.length / 3);
  const rows = [PRODUCTS.slice(0, third), PRODUCTS.slice(third, third * 2), PRODUCTS.slice(third * 2)];
  return (
    <>
      <section id="start" className="scroll-mt-20 container mx-auto px-4 py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <h2 className="text-5xl font-extralight leading-[1.02] tracking-tight text-balance text-lightText sm:text-6xl dark:text-darkText">{n.heading}</h2>
            <span aria-hidden className="mt-8 block h-1 w-24 rounded-full" style={{ backgroundImage: houseGradient() }} />
            <p className="mt-8 max-w-xl text-xl font-light text-lightTextMuted sm:text-2xl dark:text-darkTextMuted">{n.line}</p>
            <div className="mt-10">
              <SignUpButton from="get_started" label={n.button} />
            </div>
            <p className="mt-5 text-base font-light text-lightTextMuted dark:text-darkTextMuted">{n.smallPrint}</p>
          </Reveal>

          <div
            aria-hidden
            className="relative -rotate-3 space-y-4 overflow-hidden py-6"
            style={{ maskImage: "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)", WebkitMaskImage: "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)" }}
          >
            {rows.map((row, r) => (
              <div key={r} className={`flex w-max gap-3 ${r === 1 ? "queso-marquee-reverse" : "queso-marquee"}`}>
                {[...row, ...row, ...row, ...row].map((t, i) => (
                  <span
                    key={`${t.key}-${i}`}
                    className="inline-flex items-center gap-3 rounded-full border border-lightText/10 bg-white/80 px-6 py-4 text-xl font-light text-lightText shadow-[0_10px_30px_-20px_rgba(15,26,42,0.5)] dark:border-darkText/10 dark:bg-white/[0.04] dark:text-darkText"
                  >
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: t.accent, boxShadow: `0 0 12px ${t.accent}` }} />
                    {t.name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* A rounded card, not an edge-to-edge strip (his call, 2026-12-10). */}
      <div className="container mx-auto px-4 pb-8">
        <Link
          href="/tools"
          className="group mx-auto block max-w-6xl overflow-hidden rounded-[2.5rem] shadow-[0_40px_80px_-45px_rgba(212,0,0,0.55)] transition-transform duration-300 hover:-translate-y-0.5"
          style={{ backgroundImage: houseGradient("to left") }}
        >
          <div className="flex flex-col gap-5 px-8 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-12 sm:py-12">
            <p className="max-w-3xl text-2xl font-light leading-tight tracking-tight text-[#0B0D12] sm:text-4xl">{HOME.catalogBanner.line}</p>
            <span className="inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-[#0B0D12] px-6 py-3.5 text-base font-semibold text-white transition-transform group-hover:translate-x-1 sm:self-auto">
              {HOME.catalogBanner.link}
              <span aria-hidden>→</span>
            </span>
          </div>
        </Link>
      </div>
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
    <section className="relative overflow-hidden bg-bandLight dark:bg-[#0B0D12]">
      <div className="container relative mx-auto px-4 py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-4xl font-extralight leading-[1.04] tracking-tight text-lightText sm:text-5xl dark:text-white">{r.title}</h2>
            <p className="mt-6 text-lg font-light text-lightTextMuted dark:text-white/60">{r.subtitle}</p>
            <span aria-hidden className="mt-8 block h-1 w-24 rounded-full" style={{ backgroundImage: houseGradient() }} />
            {figures.length > 0 && (
              <>
                <p className="mt-10 text-base font-light text-lightTextMuted dark:text-white/45">{r.note}</p>
                <dl className="mt-4 space-y-5">
                  {figures.map((m) => (
                    <div key={m.key} className="flex items-baseline justify-between gap-6 border-b border-lightText/10 pb-4 dark:border-white/10">
                      <dt className="flex items-center gap-3 text-lg font-light text-lightTextMuted dark:text-white/70">
                        <span aria-hidden className="h-[3px] w-5 rounded-full" style={{ backgroundColor: m.color }} />
                        {m.label}
                      </dt>
                      <dd className="text-4xl font-extralight tabular-nums tracking-tight text-lightText dark:text-white">{formatGrowth(m.figure!.growth)}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
              <Link href="/report-card" className={arrowTone("light")}>
                <ArrowMark size="sm" label={r.reportLink} />
              </Link>
              <Link href="/tools/website" className={arrowTone("light")}>
                <ArrowMark size="sm" label={r.websiteLink} />
              </Link>
            </div>
          </div>
          {/* The chart on its own screen, dark in both modes, like a dashboard. */}
          {figures.length > 0 && (
            <div className="rounded-[2rem] bg-[#0B0D12] p-6 shadow-[0_40px_80px_-40px_rgba(15,26,42,0.55)] ring-1 ring-white/10 sm:p-8">
              <WebsiteChart figures={metrics} />
            </div>
          )}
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
    <section className="container mx-auto px-4 pt-8">
      <div data-dark-section className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-[#0B0D12] px-8 py-14 shadow-[0_50px_100px_-50px_rgba(15,26,42,0.6)] dark:ring-1 dark:ring-white/10 sm:px-12 sm:py-16 lg:px-16">
        <span aria-hidden className="absolute inset-x-0 top-0 h-1" style={{ backgroundImage: houseGradient() }} />
        <div className="relative grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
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
