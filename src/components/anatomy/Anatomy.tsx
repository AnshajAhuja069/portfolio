"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type CSSProperties } from "react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";
import { csShots } from "@/content/community-servers";
import { ArrowRight } from "@/components/ArrowRight";
import { SectionCritter } from "@/components/critters/SectionCritter";
import s from "./Anatomy.module.css";

/**
 * "A community, taken apart": the shipped Community Servers desktop screen,
 * split into its real regions and exploded into 3D as you scroll.
 *
 * - CSS renders the final, exploded state; GSAP scrubs from the flat
 *   screenshot to it inside a CSS-sticky stage (no pinning, native scroll).
 * - The legend is the accessible content; the 3D scene is decorative.
 * - Reduced motion: no sticky track, the exploded view is static.
 */

type Region = {
  id: string;
  /** Region of the screenshot, in % of its width/height. */
  x: number;
  y: number;
  w: number;
  h: number;
  /** Final lift in px (scaled down on small screens). */
  z: number;
  /** Legend number; regions without one are structural. */
  n?: number;
  highlight?: boolean;
};

const REGIONS: Region[] = [
  { id: "header", x: 0, y: 0, w: 100, h: 7, z: 24 },
  { id: "rail", x: 0, y: 7, w: 2.9, h: 93, z: 48, n: 1 },
  { id: "channels", x: 2.9, y: 7, w: 12.2, h: 93, z: 92, n: 2 },
  { id: "chat", x: 15.1, y: 7, w: 68.5, h: 93, z: 136, n: 3 },
  { id: "members", x: 83.6, y: 7, w: 16.4, h: 93, z: 180, n: 4 },
  { id: "products", x: 3, y: 59.5, w: 12, h: 18, z: 236, n: 5, highlight: true },
  { id: "reply", x: 15.8, y: 30.6, w: 22, h: 7.6, z: 276, n: 6, highlight: true },
];

const LEGEND = [
  { n: 1, title: "Server rail", text: "Every community you belong to, one tap away, in the place Discord users expect." },
  { n: 2, title: "Channels grouped by intent", text: "Important, Products, General: read this, do something, chat." },
  { n: 3, title: "The conversation", text: "Trade chat that moves fast, with a composer for text, screenshots, GIFs and stickers." },
  { n: 4, title: "Members", text: "Decorated nameplates and hover cards carry identity into the chat." },
  { n: 5, title: "Tools as channels", text: "Trading, stock, private servers and the wiki live inside the server." },
  { n: 6, title: "Replies keep context", text: "A reference line shows exactly which message a reply answers." },
];

export function Anatomy() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const [track] = q("[data-track]");
      const [stage] = q("[data-stage]");
      const [scene] = q("[data-scene]");
      const [ghost] = q("[data-ghost]");
      const layers = q<HTMLElement>("[data-layer]");
      const legend = q<HTMLElement>("[data-legend]");

      const [viewport] = q("[data-viewport]");
      const mm = gsap.matchMedia();
      mm.add(
        {
          // Tall enough screens: a CSS-sticky stage holds while the track scrolls.
          sticky: "(min-width: 900px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)",
          motion: "(prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
        // Phones and short screens: no sticky; it explodes as it passes through.
        if (!ctx.conditions?.motion) return;
        const sticky = Boolean(ctx.conditions?.sticky);
        let active = -1;
        const setActive = (i: number) => {
          if (i === active) return;
          active = i;
          stage.dataset.active = String(i);
          legend.forEach((li) => li.toggleAttribute("data-on", Number(li.dataset.legend) <= i));
        };

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: sticky ? track : viewport,
            start: sticky ? "top top" : "top 85%",
            end: sticky ? "bottom bottom" : "bottom 30%",
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              // Legend follows the lift order: one item per ~12% of the scroll.
              const p = self.progress;
              setActive(p < 0.22 ? 0 : Math.min(6, Math.floor((p - 0.22) / 0.11) + 1));
            },
          },
        });

        // 1. Flat screenshot tilts into an isometric view.
        tl.fromTo(scene, { rotateX: 0, rotateZ: 0, scale: 1 }, { rotateX: 56, rotateZ: -36, scale: 0.74, duration: 0.22 });
        tl.fromTo(ghost, { opacity: 1 }, { opacity: 0.22, duration: 0.22 }, 0);
        // 2. Layers lift one by one to their final height (from CSS --z).
        layers.forEach((layer, i) => {
          tl.fromTo(
            layer,
            { z: 0, opacity: layer.dataset.highlight ? 0 : 1 },
            { z: () => Number(layer.dataset.z) * zScale(), opacity: 1, duration: 0.1 },
            0.2 + i * 0.09,
          );
        });
        // 3. A slow drift at the end so the stack never feels frozen.
        tl.to(scene, { rotateZ: -30, duration: 0.15 }, ">");

        return () => {
          delete stage.dataset.active;
          legend.forEach((li) => li.removeAttribute("data-on"));
        };
        },
      );

      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    },
    { scope: root },
  );

  return (
    <section ref={root} id="anatomy" className={s.anatomy} aria-labelledby="anatomy-title" data-surface="paper">
      <div className={s.track} data-track>
        <div className={s.stage} data-stage>
          <div className={`container ${s.inner}`}>
            <header className={s.head}>
              <p className={`eyebrow ${s.kicker}`}>
                <span className={s.dot} aria-hidden="true" />
                Inside the work · Community Servers
              </p>
              <h2 id="anatomy-title" className={`display ${s.title}`} data-pixel>
                A community, taken apart.
              </h2>
              <p className={s.lead}>
                The Blox Fruits community we shipped, layer by layer. Discord-familiar where it should be, Gamersberg-native
                where it counts.
              </p>
            </header>

            <div className={s.viewport} aria-hidden="true" data-viewport>
              <div className={s.scene} data-scene>
                <div className={s.ghost} data-ghost>
                  <Shot />
                </div>
                {REGIONS.map((r) => (
                  <div
                    key={r.id}
                    className={`${s.layer} ${r.highlight ? s.highlight : ""}`}
                    data-layer
                    data-z={r.z}
                    data-highlight={r.highlight ? "" : undefined}
                    style={
                      {
                        left: `${r.x}%`,
                        top: `${r.y}%`,
                        width: `${r.w}%`,
                        height: `${r.h}%`,
                        "--z": `${r.z}px`,
                      } as CSSProperties
                    }
                  >
                    <div
                      className={s.crop}
                      style={{
                        width: `${(100 / r.w) * 100}%`,
                        height: `${(100 / r.h) * 100}%`,
                        left: `${(-r.x / r.w) * 100}%`,
                        top: `${(-r.y / r.h) * 100}%`,
                      }}
                    >
                      <Shot />
                    </div>
                    {r.n && <span className={s.pin}>{r.n}</span>}
                  </div>
                ))}
              </div>
            </div>

            <div className={s.side}>
              <SectionCritter animal="owl" className={s.anatomyPet} align="end" />
              <ol className={s.legend} role="list">
                {LEGEND.map((l) => (
                  <li key={l.n} data-legend={l.n}>
                    <span className={s.legendN} aria-hidden="true">
                      {l.n}
                    </span>
                    <div>
                      <h3 className={s.legendTitle}>{l.title}</h3>
                      <p className={s.legendText}>{l.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link href="/work/community-servers" className={s.cta} data-magnetic>
                Read the case study
                <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Same src and sizes everywhere, so the browser downloads it once. */
function Shot() {
  return (
    <Image
      src={csShots.desktop.src}
      width={csShots.desktop.width}
      height={csShots.desktop.height}
      alt=""
      sizes="(max-width: 899px) 92vw, 760px"
      quality={75}
      className={s.img}
    />
  );
}

/** Smaller lift on narrow screens so the stack stays inside the frame. */
function zScale() {
  return window.matchMedia("(max-width: 899.98px)").matches ? 0.38 : 1;
}
