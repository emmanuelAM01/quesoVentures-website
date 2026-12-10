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
 * The home, as one issue of a magazine (rebuilt 2026-12-10, his call: simple
 * to the eye, Y2K magazine). The cover, Start for free with the way to the
 * catalog under it, the report card, who is behind it, and the close. The
 * catalog itself lives on its own page (/tools), so nothing is shown twice.
 *
 * Every word is in copy/home.ts.
 */

/** Chrome lettering, the Y2K way: silver with a bright band through the middle. */
const CHROME: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(180deg, #FFFFFF 0%, #E8EBF0 36%, #8B94A5 50%, #DDE2E8 62%, #FFFFFF 100%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
  filter: "drop-shadow(0 2px 0 rgba(0,0,0,0.35))",
};

/** A starburst sticker's outline: 18 points around a circle. */
const BURST = (() => {
  const n = 18;
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 === 0 ? 50 : 41;
    const a = (Math.PI * i) / n;
    pts.push(
      `${(50 + r * Math.cos(a)).toFixed(1)}% ${(50 + r * Math.sin(a)).toFixed(1)}%`,
    );
  }
  return `polygon(${pts.join(", ")})`;
})();

/** Bars for the cover's barcode. Fixed, so the page renders the same every time. */
const BARS = [
  3, 1, 1, 2, 1, 3, 2, 1, 1, 1, 3, 1, 2, 2, 1, 1, 3, 1, 1, 2, 1, 1, 2, 3, 1, 1,
  2, 1, 3, 1,
];

/**
 * The cover. The name across the top, one line, one button, and the cover
 * star: one business's phone, with the tools at work on it, standing over the
 * masthead the way a cover star does. Down the side, two cover lines. Along
 * the bottom, the issue strip and the barcode.
 */
export function CompanyHero() {
  const c = HOME.cover;
  return (
    <section
      data-dark-section
      className="relative -mt-[76px] overflow-hidden bg-[#0B0D12] pt-[76px]"
    >
      <LavaLamp scrim={0.6} />
      <div className="container relative mx-auto flex min-h-[calc(100svh-76px)] flex-col px-4 pt-6 sm:pt-10">
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col">
          {/* The masthead. */}
          <div aria-hidden className="select-none">
            <p
              className="text-[26vw] font-black uppercase italic leading-[0.78] tracking-[-0.05em] sm:text-[20vw] lg:text-[12.5rem] xl:text-[14rem]"
              style={CHROME}
            >
              {c.masthead}
            </p>
            <p className="mt-3 text-sm font-semibold uppercase tracking-[0.7em] text-white/70 sm:text-base">
              {c.mastheadSmall}
            </p>
          </div>

          <div className="mt-10 grid flex-1 grid-cols-[minmax(0,1fr)] items-start gap-14 pb-12 lg:mt-0 lg:grid-cols-[1fr_0.9fr]">
            <div className="lg:pt-14">
              <h1 className="max-w-xl text-4xl font-extralight leading-[1.04] tracking-tight text-balance text-white sm:text-5xl">
                {c.headline}
              </h1>
              <div className="mt-9">
                <SignUpButton from="hero" tone="dark" label={c.button} />
              </div>
              <ul className="mt-12 max-w-md space-y-4 border-t border-white/15 pt-6">
                {c.coverLines.map((l) => (
                  <li
                    key={l.bold}
                    className="text-lg font-light leading-snug text-white/75"
                  >
                    <span className="font-black uppercase italic tracking-tight text-white">
                      {l.bold}
                    </span>{" "}
                    {l.rest}
                  </li>
                ))}
              </ul>
            </div>

            {/* The cover star, over the masthead on a wide screen. */}
            <div className="relative lg:-mt-24 xl:-mt-28">
              <div
                aria-hidden
                className="absolute -right-2 -top-6 z-10 flex h-28 w-28 rotate-12 flex-col items-center justify-center bg-darkAccent text-center text-[#0B0D12] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] sm:-right-6 sm:h-32 sm:w-32"
                style={{ clipPath: BURST }}
              >
                {c.sticker.map((line) => (
                  <span
                    key={line}
                    className="block text-lg font-black uppercase italic leading-none tracking-tight sm:text-xl"
                  >
                    {line}
                  </span>
                ))}
              </div>
              <HeroSearch names={HOME.sampleBusinesses} />
            </div>
          </div>

          {/* The issue strip, like the corner of a magazine. */}
          <div className="flex items-end justify-between gap-6 border-t border-white/15 py-5 text-xs font-semibold uppercase tracking-[0.25em] text-white/55">
            <span>{c.issue}</span>
            <span className="flex items-end gap-4">
              <span
                aria-hidden
                className="hidden h-7 items-end gap-[2px] sm:flex"
              >
                {BARS.map((w, i) => (
                  <span
                    key={i}
                    className="h-full bg-white/60"
                    style={{ width: w }}
                  />
                ))}
              </span>
              <span className="text-white/80">{c.price}</span>
            </span>
          </div>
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
      <section
        id="start"
        className="scroll-mt-20 container mx-auto px-4 py-24 sm:py-32"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-end lg:gap-20">
          <Reveal>
            <h2 className="text-6xl font-black uppercase italic leading-[0.86] tracking-[-0.04em] text-lightText sm:text-7xl xl:text-8xl dark:text-darkText">
              {f.heading}
            </h2>
            <span
              aria-hidden
              className="mt-8 block h-1.5 w-28 rounded-full"
              style={{ backgroundImage: houseGradient() }}
            />
          </Reveal>
          <div>
            <ol className="border-t border-lightText/15 dark:border-darkText/15">
              {f.points.map((point, i) => (
                <li
                  key={point}
                  className="flex gap-5 border-b border-lightText/15 py-5 text-lg font-light text-lightText dark:border-darkText/15 dark:text-darkText"
                >
                  <span className="w-7 shrink-0 font-black italic tabular-nums text-lightAccent dark:text-darkAccent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>
            <div className="mt-9">
              <SignUpButton from="get_started" label={f.button} />
            </div>
          </div>
        </div>
      </section>

      <Link
        href="/tools"
        className="group block"
        style={{ backgroundImage: houseGradient("to left") }}
      >
        <div className="container mx-auto px-4">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:py-12">
            <p className="max-w-3xl text-2xl font-light leading-tight tracking-tight text-[#0B0D12] sm:text-4xl">
              {HOME.catalogBanner.line}
            </p>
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

/**
 * The proof, live: the average website client's numbers off the Report Card.
 * With no card (the portal is down, or no PORTAL_URL) it keeps its heading and
 * links and shows no figures, rather than inventing any.
 */
export function ProofBand({ card }: { card: ReportCard | null }) {
  const r = HOME.reportCard;
  const all = card?.groups.find((g) => g.slug === "all") ?? card?.groups[0];
  const metrics = all?.metrics ?? {};
  const figures = SERIES.map((m) => ({ ...m, figure: metrics[m.key] })).filter(
    (m) => m.figure,
  );

  return (
    <section
      data-dark-section
      className="relative overflow-hidden bg-[#0B0D12]"
    >
      <div className="container relative mx-auto px-4 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <h2 className="max-w-4xl text-4xl font-black uppercase italic leading-[0.92] tracking-[-0.03em] text-white sm:text-6xl">
            {r.title}
          </h2>
          <p className="mt-6 max-w-2xl text-xl font-light text-white/65 sm:text-2xl">
            {r.subtitle}
          </p>
          <span
            aria-hidden
            className="mt-8 block h-1.5 w-28 rounded-full"
            style={{ backgroundImage: houseGradient() }}
          />

          <div className="mt-14 grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[1fr_1.2fr]">
            <div>
              {figures.length > 0 && (
                <>
                  <p className="text-base font-light text-white/50">{r.note}</p>
                  <dl className="mt-5 space-y-5">
                    {figures.map((m) => (
                      <div
                        key={m.key}
                        className="flex items-baseline justify-between gap-6 border-b border-white/10 pb-4"
                      >
                        <dt className="flex items-center gap-3 text-lg font-light text-white/70">
                          <span
                            aria-hidden
                            className="h-[3px] w-5 rounded-full"
                            style={{ backgroundColor: m.color }}
                          />
                          {m.label}
                        </dt>
                        <dd className="text-4xl font-extralight tabular-nums tracking-tight text-white">
                          {formatGrowth(m.figure!.growth)}
                        </dd>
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
        <span
          aria-hidden
          className="mx-auto mt-9 block h-1 w-24 rounded-full"
          style={{ backgroundImage: houseGradient() }}
        />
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
    <section
      data-dark-section
      className="relative overflow-hidden bg-[#0B0D12]"
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-1.5"
        style={{ backgroundImage: houseGradient() }}
      />
      <div className="container relative mx-auto px-4 py-24 sm:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <h2 className="text-4xl font-black uppercase italic leading-[0.92] tracking-[-0.03em] text-white sm:text-6xl">
              {p.name}
            </h2>
            <p className="mt-8 text-5xl font-extralight tabular-nums tracking-tight text-white">
              ${PRICES.plan}{" "}
              <span className="text-2xl text-white/60">{p.perMonth}</span>
            </p>
          </div>
          <div>
            <ul className="space-y-3 text-lg font-light text-white/80">
              {p.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span
                    aria-hidden
                    className="mt-[0.7em] h-[3px] w-3 shrink-0 rounded-full bg-white/50"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-base font-light text-white/55">
              {p.smallPrint}
            </p>
            <div className="mt-9">
              <SignUpButton from="tools" tone="dark" label={p.button} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
