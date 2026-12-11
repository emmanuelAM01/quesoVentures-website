"use client";

import { useEffect, useRef } from "react";
import QuesoMark from "components/QuesoMark";
import { openGetStarted } from "components/GetStarted";
import { productByKey, type Product } from "components/catalog";

/**
 * Closest ring: the tools an owner meets first, at top, right, bottom, left.
 * Outer ring: the rest, in the gaps between them, so no two labels meet.
 */
const INNER = ["website", "frontdesk", "chat", "booking"];
const OUTER = ["quotes", "rewards", "email", "leads", "organization", "forms", "invoicing", "revenue"];
const R_IN = 23;
const R_OUT = 39;

/** Where the label sits: always on the far side of its dot. */
type Side = "top" | "bottom" | "left" | "right";
type Node = { tool: Product; x: number; y: number; side: Side };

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

const INNER_NODES = ring(INNER, R_IN, -Math.PI / 2);
const OUTER_NODES = ring(OUTER, R_OUT, -Math.PI / 2 + Math.PI / 8);
const TOOLS: Node[] = [...INNER_NODES, ...OUTER_NODES];

/** Point 0 is the centre; tools follow in TOOLS order. */
const POINTS = [{ x: 50, y: 50 }, ...TOOLS];
const nI = INNER_NODES.length;
const nO = OUTER_NODES.length;
const inner = (i: number) => 1 + ((i + nI) % nI);
const outer = (i: number) => 1 + nI + ((i + nO) % nO);

/**
 * The wiring, so it reads as one network and not loose ends: the centre to
 * the inner ring, each ring to its neighbours, and every outer tool to the
 * two inner tools it sits between.
 */
const EDGES: [number, number][] = [
  ...INNER_NODES.map((_, i) => [0, inner(i)] as [number, number]),
  ...INNER_NODES.map((_, i) => [inner(i), inner(i + 1)] as [number, number]),
  ...OUTER_NODES.map((_, i) => [outer(i), outer(i + 1)] as [number, number]),
  // Outer i sits between inner floor(i/2) and the one after it.
  ...OUTER_NODES.flatMap((_, i) => {
    const a = Math.floor(i / 2);
    return [
      [outer(i), inner(a)],
      [outer(i), inner(a + 1)],
    ] as [number, number][];
  }),
];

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
 * The Queso mark sits in the middle as a dark app icon; every tool sits
 * around it, wired to its neighbours. Moving the cursor across it heats the
 * tools under it, faster movement more heat, and the heat spreads along the
 * wires to the tools next door and cools off: rosso, orion, modena. Left
 * alone it lights a tool every so often, so it never sits still. Tapping a
 * tool opens it.
 */
export default function NetworkMap() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const labels = useRef<(HTMLSpanElement | null)[]>([]);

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
        const i = 1 + Math.floor(Math.random() * TOOLS.length);
        h[i] = Math.min(1.4, h[i] + 1);
        nextAuto = now + 1700 + Math.random() * 900;
      }

      // Heat flows along the wires, then everything cools a little.
      for (let pass = 0; pass < 1; pass++) {
        for (const [a, b] of EDGES) {
          const f = 0.009 * (h[a] - h[b]);
          h[a] -= f;
          h[b] += f;
        }
      }
      for (let i = 0; i < h.length; i++) h[i] *= 0.972;
    };

    const draw = () => {
      ctx.clearRect(0, 0, size, size);

      // Faint rings, so the shape is there before anything is warm.
      ctx.lineWidth = 1;
      ctx.strokeStyle = withAlpha(ink, 0.06);
      for (const r of [R_IN, R_OUT]) {
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, (r / 100) * size, 0, Math.PI * 2);
        ctx.stroke();
      }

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
        ctx.strokeStyle = withAlpha(ink, 0.12);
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

      // Tools: a glow by heat, then the dot.
      for (let i = 1; i < POINTS.length; i++) {
        const x = px(i), y = py(i), v = h[i];
        if (v > 0.03) {
          const r = 8 + Math.min(1.3, v) * 34;
          const g = ctx.createRadialGradient(x, y, 0, x, y, r);
          g.addColorStop(0, heat(v, Math.min(0.55, v * 0.6)));
          g.addColorStop(1, heat(v, 0));
          ctx.fillStyle = g;
          ctx.fillRect(x - r, y - r, r * 2, r * 2);
        }
        // The dot fades from the plain ring to the heat colour as it warms.
        const k = Math.min(1, v * 1.4);
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fillStyle = ground;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = withAlpha(ink, 0.3 * (1 - k));
        ctx.stroke();
        if (k > 0.02) {
          ctx.fillStyle = heat(v, k);
          ctx.fill();
          ctx.strokeStyle = heat(v, k);
          ctx.stroke();
        }

        const label = labels.current[i - 1];
        if (label) label.style.opacity = String(0.5 + 0.5 * Math.min(1, v * 1.6));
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
    <div ref={box} className="relative mx-auto aspect-square w-full max-w-[560px] touch-pan-y text-lightText dark:text-darkText">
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

      {/* The tools: an invisible hit area on each dot, and its label. */}
      {TOOLS.map((n, i) => (
        <button
          key={n.tool.key}
          type="button"
          onClick={() => openGetStarted(n.tool.key, "home")}
          aria-label={n.tool.name}
          className="group absolute h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
        >
          <span
            ref={(s) => {
              labels.current[i] = s;
            }}
            aria-hidden
            style={{ opacity: 0.5 }}
            className={`absolute w-max [text-shadow:0_0_3px_#EFF1F4,0_0_6px_#EFF1F4,0_0_10px_#EFF1F4] dark:[text-shadow:0_0_3px_#0B0D12,0_0_6px_#0B0D12,0_0_10px_#0B0D12] max-w-[6.5rem] text-[12px] font-light leading-tight transition-[font-weight] group-hover:!opacity-100 sm:max-w-[9rem] sm:text-[15px] ${LABEL[n.side]}`}
          >
            {n.tool.name}
          </span>
        </button>
      ))}
    </div>
  );
}

const LABEL: Record<Side, string> = {
  top: "bottom-full left-1/2 mb-1 -translate-x-1/2 text-center",
  bottom: "top-full left-1/2 mt-1 -translate-x-1/2 text-center",
  right: "left-full top-1/2 ml-1.5 -translate-y-1/2 text-left",
  left: "right-full top-1/2 mr-1.5 -translate-y-1/2 text-right",
};
