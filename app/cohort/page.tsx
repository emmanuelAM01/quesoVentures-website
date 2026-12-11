import type { Metadata } from "next";
import Footer from "components/Footer";
import CohortForm from "components/CohortForm";
import LavaLamp from "components/LavaLamp";
import Reveal from "components/Reveal";
import { houseGradient } from "components/livery";
import { COHORT } from "copy/cohort";

const URL = "https://www.quesoventures.com/cohort";

export const metadata: Metadata = {
  title: COHORT.title,
  description: COHORT.description,
  alternates: { canonical: URL },
  openGraph: {
    title: COHORT.title,
    description: COHORT.description,
    url: URL,
    siteName: "Queso Ventures",
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "Queso Ventures" }],
    locale: "en_US",
    type: "website",
  },
};

/**
 * The Queso Cohort: a placeholder page, the ask and the waitlist. Laid out
 * like /contact: the hero on the left over the lava, the form on the right.
 * Words are in copy/cohort.ts.
 */
export default function CohortPage() {
  return (
    <div className="flex min-h-screen flex-col bg-lightBG dark:bg-darkBG">
      <main>
        <section className="-mt-[76px] grid sm:-mt-20 lg:min-h-[100svh] lg:grid-cols-2">
          <div data-dark-section className="relative flex min-h-[70svh] items-end overflow-hidden lg:min-h-0">
            <LavaLamp scrim={0.5} />
            <div className="relative w-full px-6 pb-14 pt-40 sm:px-12 lg:px-16 lg:pb-20 xl:px-24">
              <Reveal>
                <h1 className="text-balance text-5xl font-light leading-[1.02] tracking-tight text-white sm:text-6xl xl:text-7xl">
                  {COHORT.heading}
                </h1>
                <span aria-hidden className="mt-8 block h-1 w-24 rounded-full" style={{ backgroundImage: houseGradient() }} />
                <p className="mt-8 max-w-md text-xl font-light leading-relaxed text-white/85 sm:text-2xl">{COHORT.line}</p>
              </Reveal>
            </div>
          </div>

          <div id="waitlist" className="flex items-center bg-panelLight px-6 py-16 dark:bg-panelDark sm:px-12 lg:px-16 lg:pt-32 xl:px-24">
            <Reveal delay={150} className="mx-auto w-full max-w-lg">
              <CohortForm />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
