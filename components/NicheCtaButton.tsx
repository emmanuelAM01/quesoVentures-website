"use client";

import type { Placement } from "components/analytics";
import ArrowMark, { arrowTone, type ArrowTone } from "components/ArrowMark";
import { goSignUp } from "components/signup";

interface Props {
  message: string;
  label: string;
  /** "onDark" is the hero and closing CTA: house yellow, which is the only
   *  button that holds its own against the blob field or a photograph. */
  variant?: "primary" | "secondary" | "onDark" | "pill" | "arrow";
  /** For "arrow" only: on the page ground, or over a photograph. */
  tone?: ArrowTone;
  /** Where this button sits, so the dashboard can rank CTA sources. */
  from?: Placement;
}

export default function NicheCtaButton({
  message,
  label,
  variant = "primary",
  tone = "light",
  from = "hero",
}: Props) {
  // Every one of these used to open the free report form. Now they all go to
  // the free sign-up; `message` is kept so callers do not have to change, and
  // is no longer sent anywhere.
  void message;
  const open = () => goSignUp(from);

  if (variant === "arrow") {
    return (
      <button type="button" onClick={open} className={arrowTone(tone)}>
        <ArrowMark label={label} tone={tone} />
      </button>
    );
  }

  if (variant === "pill") {
    return (
      <button
        type="button"
        onClick={open}
        className="inline-flex items-center whitespace-nowrap rounded-full bg-lightButton px-4 py-2 text-[15px] font-semibold text-lightBG transition-colors hover:bg-lightButtonHover dark:bg-darkButton dark:text-darkBG dark:hover:bg-darkButtonHover"
      >
        {label}
      </button>
    );
  }

  if (variant === "onDark") {
    return (
      <button
        type="button"
        onClick={open}
        className="w-full sm:w-auto inline-flex items-center justify-center whitespace-nowrap rounded-full bg-darkButton hover:bg-darkButtonHover px-7 py-3.5 text-base font-semibold text-darkBG transition-colors"
      >
        {label}
      </button>
    );
  }

  if (variant === "secondary") {
    return (
      <button
        type="button"
        onClick={open}
        className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-lightBorder dark:border-darkBorder px-5 py-3 sm:px-6 text-base font-semibold text-lightText dark:text-darkText hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
      >
        {label}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={open}
      className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-lightButton hover:bg-lightButtonHover dark:bg-darkButton dark:hover:bg-darkButtonHover px-6 py-3.5 text-base sm:px-8 sm:py-4 sm:text-lg font-semibold text-lightBG dark:text-darkBG transition-colors"
    >
      {label}
    </button>
  );
}
