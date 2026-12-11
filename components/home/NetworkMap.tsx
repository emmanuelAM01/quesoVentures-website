"use client";

import { useEffect, useRef, useState } from "react";
import QuesoMark from "components/QuesoMark";
import { openGetStarted } from "components/GetStarted";
import { OUTCOMES, packFor, productsFor, type Outcome, type Product } from "components/catalog";

/*
 * The layout tells the story (his call, 2026-12-10): Queso in the middle,
 * the tools on a ring around it, and the business outcomes at the ends. Every
 * tool is wired to the centre and to the outcome it delivers, nothing else,
 * so it reads as a clean tree and heat from a tool runs out to its outcome.
 *
 * Outcomes sit evenly around the outside, starting at the top. Each one's
 * tools fan out on the inner ring around its angle.
 */
const R_TOOL = 22;
const R_OUTCOME = 39;
const FAN = (14 * Math.PI) / 180; // between two tools of the same outcome

type Side = "top" | "bottom";
type Point = { x: number; y: number; side: Side };
type ToolPoint = Point & { tool: Product };
type OutcomePoint = Point & { outcome: Outcome };

const at = (angle: number, radius: number): Point => {
  const sn = Math.sin(angle);
  return { x: 50 + Math.cos(angle) * radius, y: 50 + sn * radius, side: sn < 0 ? "top" : "bottom" };
};

const OUTCOME_POINTS: OutcomePoint[] = OUTCOMES.map((outcome, i) => ({
  outcome,
  ...at(-Math.PI / 2 + (i / OUTCOMES.length) * Math.PI * 2, R_OUTCOME),
}));

const TOOL_POINTS: ToolPoint[] = OUTCOMES.flatMap((o, i) => {
  const centre = -Math.PI / 2 + (i / OUTCOMES.length) * Math.PI * 2;
  const tools = productsFor(o.key);
  return tools.map((tool, j) => ({ tool, ...at(centre + (j - (tools.length - 1) / 2) * FAN, R_TOOL) }));
});

/** Index 0 is the centre, then the tools, then the outcomes. */
const POINTS = [{ x: 50, y: 50 }, ...TOOL_POINTS, ...OUTCOME_POINTS];
const T0 = 1;
const O0 = 1 + TOOL_POINTS.length;
const isTool = (i: number) => i >= T0 && i < O0;

const EDGES: [number, number][] = [
  // Queso runs every tool.
  ...TOOL_POINTS.map((_, i) => [0, T0 + i] as [number, number]),
  // Each tool delivers its outcome.
  ...TOOL_POINTS.map((t, i) => [T0 + i, O0 + OUTCOMES.findIndex((o) => o.key === t.tool.outcome)] as [number, number]),
];

/** Where an outcome goes when tapped: its set if it has one, else its tool. */
const outcomeTarget = (o: Outcome) => {
  const pack = packFor(o.key);
  return pack ? `pack:${pack.key}` : productsFor(o.key)[0]?.key;
};

/** Thermal ramp in the house paints: cool rosso, then orion, then modena. */
const RAMP: [number, [number, number, number]][] = [
  [0, [212, 0, 0]],
  [0.55, [255, 90, 0]],
  [0.9, [254, 167, 0]],
  [1.3, [252, 233, 3]],
];
function heat(v: number, alpha: number) {
  const t = Math.max(0, Math.min(1.3, v));
  let i = 0;
  while (i < RAMP.length - 2 && t > RAMP[i + 1][0]) i++;
  const [a, ca] = RAMP[i];
  const [b, cb] = RAMP[i + 1];
  const k = Math.min(1, Math.max(0, (t - a) / (b - a)));
  const c = ca.map((x, j) => Math.round(x + (cb[j] - x) * k));
  return `rgba(${c[0]},${c[1]},${c[2]},${alpha})`;
}

/**
 * The Queso Network, drawn as a heat graph (his call, 2026-12-10).
 *
 * The Queso mark sits in the middle as a dark app icon, the tools on a ring
 * around it, the business outcomes at the ends. Moving the cursor heats what
 * is under it, faster movement more heat, and the heat runs along the wires,
 * tool to outcome, and cools off: rosso, orion, modena. Left alone it lights
 * a tool every so often, so it never sits still. Tapping a tool opens it;
 * tapping an outcome opens its set.
 */
export default function NetworkMap() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const toolLabels = useRef<(HTMLSpanElement | null)[]>([]);
  const outcomeLabels = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const el = box.current;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!el || !cv || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const h = new Float32Array(POINTS.length);
    let size = 0;
    let dpr = 1;
    let ink = "rgb(15,26,42)";
    let ground = "rgb(239,241,244)";
    const cur = { x: -1, y: -1, px: -1, py: -1, inside: false, heat: 0, last: 0 };
    let raf = 0;
    let frame = 0;
    let visible = true;
    let nextAuto = performance.now() + 900;

    const readColours = () => {
      const cs = getComputedStyle(el);
      ink = cs.color;
      ground = document.documentElement.classList.contains("dark") ? "rgb(11,13,18)" : "rgb(239,241,244)";
    };
    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      size = el.clientWidth;
      cv.width = Math.round(size * dpr);
      cv.height = Math.round(size * dpr);
      cv.style.width = `${size}px`;
      cv.style.height = `${size}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const withAlpha = (rgb: string, a: number) => {
      const [r = 0, g = 0, b = 0] = (rgb.match(/[\d.]+/g) ?? []).map(Number);
      return `rgba(${r}, ${g}, ${b}, ${a})`;
    };
    const px = (i: number) => (POINTS[i].x / 100) * size;
    const py = (i: number) => (POINTS[i].y / 100) * size;

    const step = (now: number) => {
      // The cursor heats what is under it, by how fast it is moving.
      if (cur.inside && cur.px >= 0) {
        const speed = Math.hypot(cur.x - cur.px, cur.y - cur.py);
        cur.heat = Math.min(1.2, cur.heat * 0.9 + speed * 0.02);
        const sigma = size * 0.085;
        for (let i = 0; i < POINTS.length; i++) {
          const d2 = (px(i) - cur.x) ** 2 + (py(i) - cur.y) ** 2;
          h[i] = Math.min(1.4, h[i] + speed * 0.03 * Math.exp(-d2 / (2 * sigma * sigma)));
        }
        if (speed > 0.5) cur.last = now;
      } else {
        cur.heat *= 0.9;
      }
      cur.px = cur.x;
      cur.py = cur.y;

      // Left alone, a tool lights up now and then.
      if (now > nextAuto && now - cur.last > 1800) {
        const i = T0 + Math.floor(Math.random() * TOOL_POINTS.length);
        h[i] = Math.min(1.4, h[i] + 1);
        nextAuto = now + 1700 + Math.random() * 900;
      }

      // Heat flows along the wires, then everything cools a little.
      for (let pass = 0; pass < 1; pass++) {
        for (const [a, b] of EDGES) {
          const f = 0.014 * (h[a] - h[b]);
          h[a] -= f;
          h[b] += f;
        }
      }
      for (let i = 0; i < h.length; i++) h[i] *= 0.972;
    };

    const draw = () => {
      ctx.clearRect(0, 0, size, size);

      // The cursor's own warmth.
      if (cur.heat > 0.02 && cur.x >= 0) {
        const r = size * 0.18;
        const g = ctx.createRadialGradient(cur.x, cur.y, 0, cur.x, cur.y, r);
        g.addColorStop(0, heat(cur.heat, 0.3 * Math.min(1, cur.heat * 1.5)));
        g.addColorStop(1, heat(cur.heat, 0));
        ctx.fillStyle = g;
        ctx.fillRect(cur.x - r, cur.y - r, r * 2, r * 2);
      }

      // Wires: a cool line always, a warm one on top as heat moves through.
      for (const [a, b] of EDGES) {
        const x1 = px(a), y1 = py(a), x2 = px(b), y2 = py(b);
        ctx.lineWidth = 1;
        ctx.strokeStyle = withAlpha(ink, 0.1);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        const t = (h[a] + h[b]) / 2;
        if (t > 0.03) {
          const g = ctx.createLinearGradient(x1, y1, x2, y2);
          g.addColorStop(0, heat(h[a], Math.min(0.9, h[a] * 0.9)));
          g.addColorStop(1, heat(h[b], Math.min(0.9, h[b] * 0.9)));
          ctx.strokeStyle = g;
          ctx.lineWidth = 1 + Math.min(2, t * 2.2);
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      }

      // Tools and outcomes: a glow by heat, then the dot.
      let hottest = -1;
      for (let i = 1; i < POINTS.length; i++) {
        const x = px(i), y = py(i), v = h[i];
        const tool = isTool(i);
        if (tool && (hottest < 0 || v > h[hottest])) hottest = i;
        if (v > 0.03) {
          const r = (tool ? 8 : 12) + Math.min(1.3, v) * (tool ? 30 : 40);
          const g = ctx.createRadialGradient(x, y, 0, x, y, r);
          g.addColorStop(0, heat(v, Math.min(0.55, v * 0.6)));
          g.addColorStop(1, heat(v, 0));
          ctx.fillStyle = g;
          ctx.fillRect(x - r, y - r, r * 2, r * 2);
        }
        // The dot fades from the plain ring to the heat colour as it warms.
        const k = Math.min(1, v * 1.4);
        ctx.beginPath();
        ctx.arc(x, y, tool ? 4.5 : 7, 0, Math.PI * 2);
        ctx.fillStyle = ground;
        ctx.fill();
        ctx.lineWidth = tool ? 1.5 : 2;
        ctx.strokeStyle = withAlpha(ink, (tool ? 0.35 : 0.45) * (1 - k));
        ctx.stroke();
        if (k > 0.02) {
          ctx.fillStyle = heat(v, k);
          ctx.fill();
          ctx.strokeStyle = heat(v, k);
          ctx.stroke();
        }
        if (!tool) {
          const label = outcomeLabels.current[i - O0];
          if (label) label.style.opacity = String(0.6 + 0.4 * Math.min(1, v * 1.6));
        }
      }

      // Only the hottest tool says its name, so the names never pile up.
      for (let j = 0; j < TOOL_POINTS.length; j++) {
        const label = toolLabels.current[j];
        if (!label) continue;
        const v = h[T0 + j];
        label.style.opacity = T0 + j === hottest && v > 0.3 ? String(Math.min(1, (v - 0.3) * 3)) : "0";
      }

      if (glow.current) glow.current.style.opacity = String(0.3 + 0.5 * Math.min(1, h[0]));
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible) return;
      step(now);
      draw();
      if (++frame % 30 === 0) readColours();
      raf = requestAnimationFrame(loop);
    };

    const local = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      cur.x = e.clientX - r.left;
      cur.y = e.clientY - r.top;
    };
    const onMove = (e: PointerEvent) => {
      local(e);
      if (!cur.inside) {
        cur.inside = true;
        cur.px = cur.x;
        cur.py = cur.y;
      }
    };
    const onLeave = () => {
      cur.inside = false;
    };
    const onDown = (e: PointerEvent) => {
      local(e);
      cur.inside = true;
      cur.px = cur.x - 30; // a tap counts as a little burst of movement
      cur.py = cur.y;
    };

    readColours();
    resize();
    if (still) {
      draw();
    } else {
      raf = requestAnimationFrame(loop);
    }

    const ro = new ResizeObserver(() => {
      resize();
      if (still) draw();
    });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !still && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(el);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("pointerdown", onDown);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <>
    {/* Phones get the plain version (his call, 2026-12-10): the map is for a mouse. */}
    <NetworkList />
    <div ref={box} className="relative mx-auto hidden aspect-square w-full max-w-[600px] text-lightText md:block dark:text-darkText">
      <canvas ref={canvas} aria-hidden className="absolute inset-0" />

      {/* The centre: the mark as an app icon on a warm glow that rises with the heat. */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div
          ref={glow}
          aria-hidden
          className="absolute inset-0 -m-8 rounded-full blur-2xl"
          style={{ opacity: 0.3, backgroundImage: "radial-gradient(circle, #FEA700, #D40000 60%, transparent 75%)" }}
        />
        <div className="relative grid h-20 w-20 place-items-center rounded-[1.6rem] bg-[#0B0D12] text-white shadow-[0_20px_40px_-16px_rgba(15,26,42,0.6)] ring-1 ring-white/10 sm:h-24 sm:w-24 sm:rounded-[1.9rem]">
          <QuesoMark active className="h-10 w-10 sm:h-12 sm:w-12" title="Queso Ventures" />
        </div>
      </div>

      {/* The tools: an invisible hit area on each dot; the name shows when it is hot or hovered. */}
      {TOOL_POINTS.map((n, i) => (
        <button
          key={n.tool.key}
          type="button"
          onClick={() => openGetStarted(n.tool.key, "home")}
          aria-label={n.tool.name}
          className="group absolute z-10 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
        >
          <span
            ref={(s) => {
              toolLabels.current[i] = s;
            }}
            aria-hidden
            style={{ opacity: 0 }}
            className={`pointer-events-none absolute w-max max-w-[7rem] text-[12px] font-normal leading-tight group-hover:!opacity-100 sm:max-w-[9rem] sm:text-[14px] ${HALO} ${LABEL[n.side]}`}
          >
            {n.tool.name}
          </span>
        </button>
      ))}

      {/* The outcomes: always named, brighter as the heat reaches them. */}
      {OUTCOME_POINTS.map((n, i) => (
        <button
          key={n.outcome.key}
          type="button"
          onClick={() => {
            const target = outcomeTarget(n.outcome);
            if (target) openGetStarted(target, "home");
          }}
          aria-label={n.outcome.label}
          className="group absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
        >
          <span
            ref={(s) => {
              outcomeLabels.current[i] = s;
            }}
            aria-hidden
            style={{ opacity: 0.6 }}
            className={`absolute w-max max-w-[6rem] text-[12px] font-normal leading-tight tracking-tight group-hover:!opacity-100 sm:max-w-[9.5rem] sm:text-[16px] ${HALO} ${LABEL[n.side]}`}
          >
            {n.outcome.label}
          </span>
        </button>
      ))}
    </div>
    </>
  );
}

/**
 * The phone version: the Queso mark on top of a thin spine, one row per
 * outcome with its tools under it. One row at a time lights up, the way a
 * tool lights up on the map. Tapping a row opens its set.
 */
function NetworkList() {
  const [on, setOn] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setOn((i) => (i + 1) % OUTCOMES.length), 1800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="relative md:hidden">
      <span aria-hidden className="absolute bottom-6 left-[23px] top-12 w-px bg-lightText/15 dark:bg-darkText/15" />
      <div className="relative grid h-12 w-12 place-items-center rounded-2xl bg-[#0B0D12] text-white shadow-[0_14px_30px_-14px_rgba(15,26,42,0.6)] ring-1 ring-white/10">
        <QuesoMark active className="h-7 w-7" title="Queso Ventures" />
      </div>
      <ul className="mt-4 space-y-1">
        {OUTCOMES.map((o, i) => {
          const lit = i === on;
          return (
            <li key={o.key}>
              <button
                type="button"
                onClick={() => {
                  const target = outcomeTarget(o);
                  if (target) openGetStarted(target, "home");
                }}
                className="flex w-full items-start gap-4 rounded-2xl py-3 pl-[17px] pr-3 text-left"
              >
                <span className="relative mt-[7px] grid h-3 w-3 shrink-0 place-items-center">
                  {lit && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#D40000]/40" />}
                  <span
                    className={`relative h-3 w-3 rounded-full border-2 transition-all duration-500 ${
                      lit
                        ? "border-transparent shadow-[0_0_12px_rgba(254,167,0,0.7)]"
                        : "border-lightText/30 bg-lightBG dark:border-darkText/30 dark:bg-darkBG"
                    }`}
                    style={lit ? { backgroundImage: "linear-gradient(135deg, #D40000, #FEA700)" } : undefined}
                  />
                </span>
                <span className={`transition-opacity duration-500 ${lit ? "opacity-100" : "opacity-60"}`}>
                  <span className="block text-lg font-normal leading-snug text-lightText dark:text-darkText">{o.label}</span>
                  <span className="mt-0.5 block text-sm font-light text-lightTextMuted dark:text-darkTextMuted">
                    {productsFor(o.key)
                      .map((t) => t.name)
                      .join(", ")}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const HALO =
  "[text-shadow:0_0_3px_#EFF1F4,0_0_6px_#EFF1F4,0_0_10px_#EFF1F4] dark:[text-shadow:0_0_3px_#0B0D12,0_0_6px_#0B0D12,0_0_10px_#0B0D12]";

const LABEL: Record<Side, string> = {
  top: "bottom-full left-1/2 mb-1 -translate-x-1/2 text-center",
  bottom: "top-full left-1/2 mt-1 -translate-x-1/2 text-center",
};
