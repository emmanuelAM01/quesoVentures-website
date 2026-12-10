/**
 * The Queso mark: the logo's wedge drawn as a single line, no colour, so it
 * sits in any theme (his call, 2026-12-10: "minimalistic like my logo",
 * our version of the ChatGPT dot or the Claude spark).
 *
 * It takes the text colour around it. Pass `active` and the three holes
 * pulse one after another, which is how a tile says "this one is working".
 * A parent with `group` also sets it off on hover.
 */
export default function QuesoMark({
  active = false,
  className = "h-6 w-6",
  title,
}: {
  active?: boolean;
  className?: string;
  /** Leave out when it sits next to its own words (it then hides from screen readers). */
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 29 26"
      fill="none"
      className={`queso-mark ${active ? "queso-mark-on" : ""} ${className}`}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <path
        d="M2.2 13.2 L12.6 1.6 C18.4 1.6 24 3 26.8 5.8 V16 L2.2 24.4 Z M2.2 13.2 L26.8 5.8"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <ellipse className="queso-mark-hole" style={{ animationDelay: "0s" }} cx={16} cy={4.3} rx={1.7} ry={0.95} fill="currentColor" />
      <circle className="queso-mark-hole" style={{ animationDelay: "0.18s" }} cx={19.6} cy={11.5} r={1.5} fill="currentColor" />
      <circle className="queso-mark-hole" style={{ animationDelay: "0.36s" }} cx={10.2} cy={16} r={2} fill="currentColor" />
    </svg>
  );
}
