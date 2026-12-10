"use client";

import { useEffect, useState } from "react";
import QuesoMark from "components/QuesoMark";
import { openGetStarted } from "components/GetStarted";
import { PRODUCTS } from "components/catalog";

/** Twelve fit the grid; these two are the least known, so they sit this one out. */
const LEAVE_OUT = new Set(["outreach", "delivery"]);
const TILES = PRODUCTS.filter((t) => !LEAVE_OUT.has(t.key)).slice(0, 12);

/**
 * What is inside the network: every tool as a plain bordered tile with the
 * Queso mark, no colour (his call, 2026-12-10, replacing the sliding pills).
 * One tile at a time "works": it lifts and its mark pulses, the way the
 * whole thing runs in the background. Tapping a tile opens that tool.
 */
export default function NetworkTiles() {
  const [on, setOn] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setOn((i) => (i + 5) % TILES.length), 1600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {TILES.map((t, i) => {
        const active = i === on;
        return (
          <li key={t.key}>
            <button
              type="button"
              onClick={() => openGetStarted(t.key, "home")}
              className={`group flex h-full w-full flex-col items-start gap-5 rounded-2xl border p-4 text-left transition-all duration-500 sm:p-5 ${
                active
                  ? "-translate-y-1 border-lightText/30 bg-white shadow-[0_24px_40px_-24px_rgba(15,26,42,0.45)] dark:border-white/25 dark:bg-white/[0.07]"
                  : "border-lightText/10 bg-white/50 hover:border-lightText/25 dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-white/20"
              }`}
            >
              <QuesoMark
                active={active}
                className={`h-7 w-7 transition-colors duration-500 ${
                  active ? "text-lightText dark:text-white" : "text-lightText/40 dark:text-white/35"
                }`}
              />
              <span className="text-[15px] font-light leading-snug text-lightText sm:text-base dark:text-darkText">{t.name}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
