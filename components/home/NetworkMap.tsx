"use client";

import { useEffect, useState } from "react";
import QuesoMark from "components/QuesoMark";
import { openGetStarted } from "components/GetStarted";
import { productByKey, type Product } from "components/catalog";
import { houseGradient } from "components/livery";

/**
 * Closest ring: the tools an owner meets first, at top, right, bottom, left.
 * Outer ring: the rest, in the gaps between them, so no two labels meet.
 */
const INNER = ["website", "frontdesk", "chat", "booking"];
const OUTER = ["quotes", "rewards", "email", "leads", "organization", "forms", "invoicing", "revenue"];
const R_IN = 23;
const R_OUT = 39;

/** Where the label sits: always on the far side of its dot, so no line crosses it. */
type Side = "top" | "bottom" | "left" | "right";
type Node = { tool: Product; x: number; y: number; side: Side };

/** Places a ring of tools evenly around the centre, in percent of the box. */
function ring(keys: string[], radius: number, start: number): Node[] {
  return keys
    .map((k) => productByKey(k))
    .filter((t): t is Product => Boolean(t))
    .map((tool, i, all) => {
      const a = start + (i / all.length) * Math.PI * 2;
      const c = Math.cos(a);
      const sn = Math.sin(a);
      const side: Side = sn < -0.3 ? "top" : sn > 0.3 ? "bottom" : c > 0 ? "right" : "left";
      return { tool, x: 50 + c * radius, y: 50 + sn * radius, side };
    });
}

const NODES: Node[] = [...ring(INNER, R_IN, -Math.PI / 2), ...ring(OUTER, R_OUT, -Math.PI / 2 + Math.PI / 8)];

const LABEL: Record<Side, string> = {
  top: "bottom-full left-1/2 mb-2 -translate-x-1/2 text-center",
  bottom: "top-full left-1/2 mt-2 -translate-x-1/2 text-center",
  right: "left-full top-1/2 ml-2.5 -translate-y-1/2 text-left",
  left: "right-full top-1/2 mr-2.5 -translate-y-1/2 text-right",
};

/**
 * The Queso Network, drawn (his call, 2026-12-10: the tiles were too tame).
 * The Queso mark sits in the middle as a dark app icon, every tool sits
 * around it on two rings, and every so often a pulse runs out from the centre
 * to one tool and lights it up, the way the work gets handed out in the
 * background. Tapping a tool opens it.
 */
export default function NetworkMap() {
  const [on, setOn] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setOn((i) => (i + 5) % NODES.length), 1900);
    return () => window.clearInterval(id);
  }, []);

  const active = NODES[on];

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px] text-lightText dark:text-darkText">
      {/* The wiring. */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <circle cx={50} cy={50} r={R_IN} fill="none" stroke="currentColor" strokeOpacity={0.08} vectorEffect="non-scaling-stroke" />
        <circle cx={50} cy={50} r={R_OUT} fill="none" stroke="currentColor" strokeOpacity={0.06} strokeDasharray="2 3" vectorEffect="non-scaling-stroke" />
        {NODES.map((n, i) => (
          <line
            key={n.tool.key}
            x1={50}
            y1={50}
            x2={n.x}
            y2={n.y}
            stroke="currentColor"
            strokeOpacity={i === on ? 0.55 : 0.1}
            strokeWidth={i === on ? 1.4 : 1}
            vectorEffect="non-scaling-stroke"
            className="transition-[stroke-opacity] duration-700"
          />
        ))}
        {/* The pulse: out from the centre to the tool that is working. */}
        <circle key={on} r={1.3} fill="#D40000">
          <animateMotion dur="0.9s" fill="freeze" path={`M50 50 L${active.x} ${active.y}`} />
        </circle>
      </svg>

      {/* The centre: the mark as an app icon on a warm glow. */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div aria-hidden className="absolute inset-0 -m-8 rounded-full opacity-40 blur-2xl" style={{ backgroundImage: houseGradient() }} />
        <div className="relative grid h-20 w-20 place-items-center rounded-[1.6rem] bg-[#0B0D12] text-white shadow-[0_20px_40px_-16px_rgba(15,26,42,0.6)] ring-1 ring-white/10 sm:h-24 sm:w-24 sm:rounded-[1.9rem]">
          <QuesoMark active className="h-10 w-10 sm:h-12 sm:w-12" title="Queso Ventures" />
        </div>
      </div>

      {/* The tools. */}
      {NODES.map((n, i) => {
        const lit = i === on;
        return (
          <button
            key={n.tool.key}
            type="button"
            onClick={() => openGetStarted(n.tool.key, "home")}
            aria-label={n.tool.name}
            className="group absolute -translate-x-1/2 -translate-y-1/2 p-1"
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
          >
            <span className="relative grid h-3.5 w-3.5 place-items-center">
              {lit && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#D40000]/40" />}
              <span
                className={`relative h-3.5 w-3.5 rounded-full border-2 transition-all duration-500 ${
                  lit
                    ? "scale-110 border-[#D40000] bg-[#D40000] shadow-[0_0_14px_rgba(212,0,0,0.6)]"
                    : "border-lightText/30 bg-lightBG group-hover:border-lightText/70 dark:border-darkText/30 dark:bg-darkBG dark:group-hover:border-darkText/70"
                }`}
              />
            </span>
            <span
              aria-hidden
              className={`absolute w-max max-w-[6.5rem] text-[12px] leading-tight transition-all duration-500 sm:max-w-[9rem] sm:text-[15px] ${LABEL[n.side]} ${
                lit ? "font-normal opacity-100" : "font-light opacity-55 group-hover:opacity-100"
              }`}
            >
              {n.tool.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
