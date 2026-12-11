"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import LavaLamp from "./LavaLamp";
import NicheCtaButton from "./NicheCtaButton";
import { houseGradient } from "./livery";
import { SITE_COPY, type SiteCopy } from "./siteCopy";

/**
 * The close, on every page: the last chapter of the book.
 *
 * A rounded card: the heading, the house rule and the line under it on the
 * left, the one way forward on the right. With a photograph (the homepage's
 * Verdun trench, his favourite) it is the whole picture nearly edge to edge,
 * and the photo drifts slower than the page (parallax). Without one it is a
 * compact card on the blob field.
 *
 * As it arrives the picture settles from a slight zoom and the words rise in.
 */
export default function FreeAuditSection({
  copy = SITE_COPY.audit,
  image,
}: {
  /** The small line under the button is optional; the site default has none. */
  copy?: SiteCopy["audit"] & { reassurance?: string };
  /**
   * Optional photograph behind the close. Homepage only, on purpose: every
   * other page opens on a photograph of its own place or trade, so its close
   * stays the blob field; the homepage opens on the blob field, so its close
   * is the photograph. One of each per page, in the opposite order.
   */
  image?: { src: string; alt: string };
}) {
  const ref = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  // Parallax on the photograph: it moves slower than the page, so the card
  // reads as a window onto the place. Written straight to the style, no renders.
  useEffect(() => {
    const box = frame.current;
    const pic = photo.current;
    if (!box || !pic || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const move = () => {
      raf = 0;
      const r = box.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      // -1 when the card enters at the bottom, 1 when it leaves at the top.
      const t = ((vh - r.top) / (vh + r.height)) * 2 - 1;
      pic.style.transform = `translate3d(0, ${(-t * r.height * 0.09).toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(move);
    };
    move();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [image]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setSeen(true);
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const rise = (delay: number) => ({
    className: `transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
      seen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
    }`,
    style: { transitionDelay: `${delay}ms` },
  });

  return (
    <section
      ref={ref}
      id="free-audit"
      className={`mx-auto scroll-mt-16 py-16 sm:py-24 ${image ? "px-3 sm:px-6" : "container px-4"}`}
    >
      {/* A rounded card (his call, 2026-12-10). With the photograph it is the
          whole picture, nearly edge to edge, with the words at its foot. */}
      <div
        ref={frame}
        data-dark-section
        className={`relative mx-auto flex overflow-hidden rounded-[2.5rem] bg-[#0B0D12] shadow-[0_50px_100px_-50px_rgba(15,26,42,0.6)] dark:ring-1 dark:ring-white/10 ${
          image ? "min-h-[560px] max-w-[1800px] items-end sm:aspect-[3/2] sm:min-h-0 lg:max-h-[92svh] lg:w-full" : "max-w-6xl"
        }`}
      >
        {image ? (
          <div ref={photo} className="absolute inset-x-0 -top-[10%] h-[120%] will-change-transform">
            <div
              className={`absolute inset-0 transition-transform duration-[2400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                seen ? "scale-100" : "scale-105"
              }`}
            >
              <Image src={image.src} alt={image.alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: "center 60%" }} />
            </div>
          </div>
        ) : (
          <LavaLamp scrim={0.45} />
        )}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background: image
              ? "linear-gradient(to top, rgba(8,10,14,0.85) 0%, rgba(8,10,14,0.35) 35%, rgba(8,10,14,0) 60%)"
              : "linear-gradient(100deg, rgba(8,10,14,0.88) 0%, rgba(8,10,14,0.6) 55%, rgba(8,10,14,0.3) 100%)",
          }}
        />

        <div className="relative grid w-full gap-10 p-8 sm:p-12 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:p-16">
          <div style={{ textShadow: "0 2px 30px rgba(0,0,0,0.45)" }}>
            <h2
              style={rise(150).style}
              className={`${rise(150).className} text-4xl font-light leading-[1.04] tracking-tight text-balance text-white sm:text-5xl xl:text-6xl`}
            >
              {copy.heading}
            </h2>
            <span
              aria-hidden
              className="mt-7 block h-1 rounded-full transition-[width] duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{ width: seen ? "6rem" : "0rem", transitionDelay: "450ms", backgroundImage: houseGradient() }}
            />
            <p style={rise(400).style} className={`${rise(400).className} mt-7 max-w-xl text-xl font-light leading-relaxed text-white/85 sm:text-2xl`}>
              {copy.sub}
            </p>
          </div>
          <div style={rise(600).style} className={`${rise(600).className} lg:justify-self-end`}>
            <NicheCtaButton from="free_audit" variant="onDark" message={copy.ctaPrefill} label={copy.cta} />
            {copy.reassurance && <p className="mt-4 text-base font-light text-white/60">{copy.reassurance}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
