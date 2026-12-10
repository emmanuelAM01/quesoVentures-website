"use client";

import type { Placement } from "./analytics";
import { goSignUp } from "./signup";

/**
 * No call sites at the moment — the free-report ask is carried by FreeAudit.
 * Kept wired to the funnel so that if it is dropped back onto a page it counts
 * from the first click rather than going quietly missing the way it did before.
 */
export default function AskDirectlyButton({ from = "hero" }: { from?: Placement }) {
  return (
    <button
      type="button"
      onClick={() => goSignUp(from)}
      className="inline-flex items-center justify-center rounded-xl border border-lightBorder dark:border-darkBorder px-6 py-3 text-base font-semibold text-lightText dark:text-darkText hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
    >
      Get started for free
    </button>
  );
}
