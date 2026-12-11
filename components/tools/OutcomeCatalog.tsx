"use client";

import { useState } from "react";
import Link from "next/link";
import ProductShot from "components/tools/ProductShot";
import QuesoMark from "components/QuesoMark";
import { openGetStarted } from "components/GetStarted";
import { houseGradient } from "components/livery";
import { CATALOG } from "copy/home";
import {
  OUTCOMES,
  productByKey,
  productsFor,
  type Outcome,
  type OutcomeKey,
  type Product,
} from "components/catalog";

/**
 * The catalog, by what an owner wants more of (rebuilt 2026-12-10, his call:
 * Stripe's products page grouped by outcome, Lindy's "hire" grid, simpler).
 *
 * One screen to scan, nothing pinned, nothing to scroll through one at a
 * time. A row of goals at the top filters the page; under each goal, its
 * tools as cards with the tool running on them, each with one price (no
 * sets since 2026-12-11). The last card is for whatever is not on the list.
 *
 * Every card opens the tool in the Get Started panel.
 * Every word is in copy/home.ts (CATALOG) and components/catalog.ts.
 */
export default function OutcomeCatalog() {
  const [only, setOnly] = useState<OutcomeKey | null>(null);
  const shown = only ? OUTCOMES.filter((o) => o.key === only) : OUTCOMES;

  return (
    <section id="tools" className="pb-28 pt-36 sm:pt-44">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-5xl font-extralight leading-[1.02] tracking-tight text-lightText sm:text-6xl dark:text-darkText">
            {CATALOG.heading}
          </h1>
          <span
            aria-hidden
            className="mt-8 block h-1 w-24 rounded-full"
            style={{ backgroundImage: houseGradient() }}
          />
          <p className="mt-8 max-w-2xl text-xl font-light text-lightTextMuted sm:text-2xl dark:text-darkTextMuted">
            {CATALOG.line}
          </p>
        </div>
      </div>

      {/* The goals, as tiles with the Queso mark (his call, 2026-12-10: no pills).
          A row that scrolls sideways on a phone, one line of seven on a wide screen. */}
      <div className="mt-12">
        <div className="container mx-auto px-4">
          <div className="-mx-4 flex max-w-6xl gap-2.5 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-auto sm:px-0 lg:grid lg:grid-cols-7 lg:overflow-visible">
            <Chip active={only === null} onClick={() => setOnly(null)}>
              {CATALOG.everything}
            </Chip>
            {OUTCOMES.map((o) => (
              <Chip
                key={o.key}
                active={only === o.key}
                accent={o.accent}
                onClick={() => setOnly(only === o.key ? null : o.key)}
              >
                {o.label}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div key={only ?? "all"} className="mx-auto max-w-6xl animate-fadeIn">
          {shown.map((o) => (
            <Goal key={o.key} outcome={o} />
          ))}
          <NotListed />
        </div>
      </div>
    </section>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  accent?: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      // The picked goal wears the house gradient (his call, 2026-12-10).
      style={active ? { backgroundImage: houseGradient("to bottom right") } : undefined}
      className={`group flex w-36 shrink-0 flex-col items-start justify-between gap-6 rounded-2xl border p-4 text-left text-[15px] font-light leading-snug transition-all duration-300 lg:w-auto ${
        active
          ? "border-transparent text-[#0B0D12] shadow-[0_24px_44px_-20px_rgba(212,0,0,0.55)]"
          : "border-lightText/10 bg-white/50 text-lightText hover:-translate-y-0.5 hover:border-lightText/30 dark:border-white/10 dark:bg-white/[0.02] dark:text-darkText dark:hover:border-white/25"
      }`}
    >
      <QuesoMark active={active} ink={active} className={`h-7 w-7 ${active ? "" : "opacity-40 group-hover:opacity-100"} transition-opacity`} />
      <span>{children}</span>
    </button>
  );
}

/** One goal: its name and line, then its tools side by side. */
function Goal({ outcome }: { outcome: Outcome }) {
  const tools = productsFor(outcome.key);
  const alone = tools.length === 1;
  return (
    <section id={outcome.key} className="scroll-mt-44 pt-16 sm:pt-20">
      <span
        aria-hidden
        className="block h-[3px] w-10 rounded-full"
        style={{ backgroundColor: outcome.accent }}
      />
      <h2 className="mt-5 text-3xl font-light tracking-tight text-lightText sm:text-4xl dark:text-darkText">
        {outcome.label}
      </h2>
      <p className="mt-3 max-w-3xl text-lg font-light text-lightTextMuted dark:text-darkTextMuted">
        {outcome.line}
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((t) => (
          <ToolCard key={t.key} tool={t} wide={alone} />
        ))}
      </div>
    </section>
  );
}

const CARD =
  "group flex h-full w-full flex-col overflow-hidden rounded-[2rem] text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1";

/** A tool: running on its own little screen, then its name, line and price. */
function ToolCard({ tool, wide = false }: { tool: Product; wide?: boolean }) {
  const price = tool.list != null ? `$${tool.list}` : (tool.priceNote ?? "");
  return (
    <button
      type="button"
      onClick={() => openGetStarted(tool.key, "tools")}
      aria-haspopup="dialog"
      className={`${CARD} border border-lightText/10 bg-white/70 hover:shadow-[0_30px_60px_-30px_rgba(15,26,42,0.35)] dark:border-darkText/10 dark:bg-white/[0.03] ${
        wide
          ? "sm:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-[1fr_1.1fr] lg:items-center"
          : ""
      }`}
    >
      <div
        className={`relative px-6 pb-2 pt-8 ${wide ? "lg:py-10" : ""}`}
        style={{
          background: `radial-gradient(ellipse 80% 70% at 50% 100%, ${tool.accent}22, transparent 70%)`,
        }}
      >
        <ProductShot product={tool} size="sm" />
      </div>
      <div
        className={`flex flex-1 flex-col px-7 pb-7 pt-4 ${wide ? "lg:py-10 lg:pr-12" : ""}`}
      >
        <p
          className={`font-light tracking-tight text-lightText dark:text-darkText ${wide ? "text-2xl lg:text-4xl" : "text-2xl"}`}
        >
          {tool.name}
        </p>
        <p className="mt-2 text-base font-light leading-relaxed text-lightTextMuted dark:text-darkTextMuted">
          {tool.line}
        </p>
        <div className="mt-auto flex items-baseline justify-between gap-4 pt-6">
          <span className="text-lg font-light tabular-nums text-lightText dark:text-darkText">
            {price}
            {tool.list != null && (
              <span className="text-sm text-lightTextMuted dark:text-darkTextMuted">
                {" "}
                / month
              </span>
            )}
          </span>
          <span className="text-[15px] font-semibold text-lightText transition-transform group-hover:translate-x-1 dark:text-darkText">
            {CATALOG.toolButton} <span aria-hidden>→</span>
          </span>
        </div>
      </div>
    </button>
  );
}

/** The last card: whatever is not on the list. */
function NotListed() {
  const n = CATALOG.notListed;
  return (
    <section className="pt-16 sm:pt-20">
      <Link
        href="/contact"
        className="group flex flex-col gap-6 rounded-[2rem] border-2 border-dashed border-lightText/20 p-8 transition-colors hover:border-lightText/40 sm:flex-row sm:items-center sm:justify-between sm:p-10 dark:border-darkText/20 dark:hover:border-darkText/40"
      >
        <div>
          <p className="text-3xl font-light tracking-tight text-lightText dark:text-darkText">
            {n.heading}
          </p>
          <p className="mt-2 text-lg font-light text-lightTextMuted dark:text-darkTextMuted">
            {n.line}
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-lightButton px-6 py-3.5 text-base font-semibold text-white transition-transform group-hover:translate-x-1 sm:self-auto dark:bg-darkButton dark:text-darkBG">
          {n.button} <span aria-hidden>→</span>
        </span>
      </Link>
    </section>
  );
}
