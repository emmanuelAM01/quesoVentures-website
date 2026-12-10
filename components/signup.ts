import { trackCtaClick, type Placement } from "components/analytics";

/**
 * The one way in: a free account on the Queso Portal (2026-12-10).
 *
 * Every "free report" button on the site used to open a form here that built
 * a report for whoever typed into it, and in practice that was vendors
 * pitching. Now the visitor makes a free account (their business picked off
 * Google, their email confirmed with a code) and runs their one free business
 * audit from inside the portal, next to everything else Queso sells.
 */
export const PORTAL = "https://portal.quesoventures.com";
export const SIGNUP_URL = `${PORTAL}/signup`;

/** The sign-up link, with the business already typed in when the page knows it. */
export function signupHref(business?: string): string {
  const name = business?.trim();
  return name ? `${SIGNUP_URL}?business=${encodeURIComponent(name)}` : SIGNUP_URL;
}

/** Count the click, then go. */
export function goSignUp(from: Placement, business?: string) {
  trackCtaClick(from);
  window.location.href = signupHref(business);
}
