import type { Metadata } from "next";
import { CATALOG } from "copy/home";
import Footer from "components/Footer";
import FreeAudit from "components/FreeAudit";
import OutcomeCatalog from "components/tools/OutcomeCatalog";
import OpenToolFromAddress from "components/home/OpenToolFromAddress";
import { QuesoPlanBand } from "components/home/HomeSections";

const URL = "https://www.quesoventures.com/tools";

export const metadata: Metadata = {
  title: CATALOG.title,
  description: CATALOG.description,
  alternates: { canonical: URL },
  openGraph: {
    title: CATALOG.title,
    description: CATALOG.description,
    url: URL,
    siteName: "Queso Ventures",
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "Queso Ventures" }],
    locale: "en_US",
    type: "website",
  },
};

/**
 * The catalog: every tool by what it gets you (OutcomeCatalog), then all of
 * it as the Queso Essentials. The homepage's banner sends the owner who already knows what
 * they want here. A tool's old address (/tools/booking) lands here as
 * /tools?tool=booking and opens that tool.
 */
export default function ToolsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-lightBG dark:bg-darkBG">
      <OpenToolFromAddress />
      <main>
        <OutcomeCatalog />
        <QuesoPlanBand />
        <FreeAudit />
      </main>
      <Footer />
    </div>
  );
}
