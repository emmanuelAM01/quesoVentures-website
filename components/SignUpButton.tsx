"use client";

import { trackCtaClick, type Placement } from "components/analytics";
import { signupHref } from "components/signup";

/** The solid "Get started for free" button. A real link, counted on the way out. */
export default function SignUpButton({
  label = "Get started for free",
  from = "hero",
  tone = "light",
  size = "lg",
}: {
  label?: string;
  from?: Placement;
  tone?: "light" | "dark";
  size?: "md" | "lg";
}) {
  const colors =
    tone === "dark"
      ? "bg-darkButton text-darkBG hover:bg-darkButtonHover"
      : "bg-lightButton text-white hover:bg-lightButtonHover dark:bg-darkButton dark:text-darkBG dark:hover:bg-darkButtonHover";
  return (
    <a
      href={signupHref()}
      onClick={() => trackCtaClick(from)}
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-full font-semibold transition-colors ${colors} ${
        size === "lg" ? "px-7 py-3.5 text-base" : "px-5 py-2.5 text-[15px]"
      }`}
    >
      {label}
    </a>
  );
}
