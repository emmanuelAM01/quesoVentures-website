import type { Product } from "components/catalog";

/**
 * The price, as a catalogue sticker: one number, tilted a few degrees, that
 * straightens when you look at it.
 *
 * One number for everybody (his call, 2026-12-11): no second price, no
 * asterisk, nothing to work out.
 */
export default function PriceTag({
  product,
  tone = "light",
  size = "md",
}: {
  product: Pick<Product, "list" | "accent">;
  tone?: "light" | "dark";
  size?: "md" | "lg";
}) {
  if (product.list == null) return null;

  const ring =
    tone === "dark"
      ? "bg-white/[0.06] text-white ring-white/20"
      : "bg-panelLight text-lightText ring-lightText/15 dark:bg-white/[0.06] dark:text-darkText dark:ring-white/20";

  return (
    <span
      className={`inline-flex -rotate-2 items-baseline gap-1 rounded-full px-4 py-1.5 ring-1 transition-transform duration-500 hover:rotate-0 ${ring} ${
        size === "lg" ? "text-3xl" : "text-xl"
      }`}
      style={{ boxShadow: `0 6px 18px -10px ${product.accent}aa` }}
    >
      <span className="font-light tabular-nums">${product.list}</span>
      <span className={`font-light opacity-60 ${size === "lg" ? "text-base" : "text-sm"}`}>/ month</span>
    </span>
  );
}
