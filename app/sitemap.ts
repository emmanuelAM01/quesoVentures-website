import fs from "fs";
import path from "path";
import type { MetadataRoute } from "next";

const BASE = "https://www.quesoventures.com";

/**
 * Last time the page's own source file changed. Beats a hardcoded date that
 * freezes months in the past and tells Google nothing here ever moves.
 */
function sourceDate(routePath: string): Date {
  const file = path.join(
    process.cwd(),
    "app",
    routePath.replace(/^\//, ""),
    "page.tsx"
  );
  try {
    return fs.statSync(file).mtime;
  } catch {
    return new Date();
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE,
      lastModified: sourceDate("/"),
      changeFrequency: "weekly" as const,
      priority: 1.0,
    },
    {
      url: `${BASE}/contact`,
      lastModified: sourceDate("/contact"),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    },
    {
      url: `${BASE}/tools`,
      lastModified: sourceDate("/tools"),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    // No tool pages: every tool opens in the Get Started panel on /tools.
    {
      url: `${BASE}/about`,
      lastModified: sourceDate("/about"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    {
      url: `${BASE}/cohort`,
      lastModified: sourceDate("/cohort"),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    },
    {
      // The data under it changes daily, so the page's own file date says
      // nothing about freshness. Weekly is what Google should expect.
      url: `${BASE}/report-card`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    },
    {
      url: `${BASE}/privacy`,
      lastModified: sourceDate("/privacy"),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
    {
      url: `${BASE}/terms`,
      lastModified: sourceDate("/terms"),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
  ];
}
