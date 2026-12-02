"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { SectionCritter } from "@/components/critters/SectionCritter";
import s from "./ScaleBand.module.css";

/**
 * Platform context, as a motion graphic: two figures count up and a
 * two-point line draws from the start of the tenure to the end. The
 * qualification sits beside the numbers, always visible. The server renders
 * the final numbers; motion only counts towards them.
 */
export function ScaleBand() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 70%", once: true } });

        // Count each figure up from its start value; text is written directly
        // (no React state per frame).
        el.querySelectorAll<HTMLElement>("[data-count]").forEach((node, i) => {
          const to = Number(node.dataset.count);
          const from = Number(node.dataset.from ?? 0);
          const decimals = Number(node.dataset.decimals ?? 0);
          const o = { v: from };
          tl.fromTo(
            o,
            { v: from },
            {
              v: to,
              duration: 1.6,
              ease: "power3.out",
              onUpdate: () => {
                node.textContent = o.v.toFixed(decimals);
              },
            },
            i * 0.15,
          );
        });

        const path = el.querySelector<SVGPathElement>("[data-line]");
        if (path) {
          const len = path.getTotalLength();
          tl.fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" }, 0);
        }
        tl.from("[data-end]", { scale: 0, transformOrigin: "50% 50%", duration: 0.5, ease: "back.out(2.5)" }, 1.1);
        tl.from("[data-note]", { y: 16, opacity: 0, duration: 0.6, ease: "power3.out" }, 0.6);
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="scale"
      className={s.band}
      aria-labelledby="scale-title"
      data-surface="accent"
      data-palette="fixed"
    >
      <div className={`container ${s.inner}`}>
        <SectionCritter animal="penguin" className={s.scalePet} align="end" />
        <div className={s.copy}>
          <p className={`eyebrow ${s.kicker}`}>Scale, with context</p>
          <h2 id="scale-title" className={`display ${s.title}`} data-pixel>
            The platform we built kept growing.
          </h2>
          <p className={s.note} data-note>
            Gamersberg platform-wide, Mar 2025 to Oct 2026, across the whole team’s work. Not the result of any single feature, and
            not monthly active users.
          </p>
        </div>

        <dl className={s.figures}>
          <div className={s.figure}>
            <dt className={s.label}>Registered users</dt>
            <dd className={`display ${s.value}`}>
              <span className={s.from}>200K</span>
              <span className={s.arrow} aria-hidden="true">
                →
              </span>
              <span className="sr-only"> to </span>
              <span data-count="1.5" data-from="0.2" data-decimals="1">
                1.5
              </span>
              <span className={s.unit}>M+</span>
            </dd>
          </div>
          <div className={s.figure}>
            <dt className={s.label}>Android downloads</dt>
            <dd className={`display ${s.value}`}>
              <span data-count="50">50</span>
              <span className={s.unit}>K+</span>
            </dd>
          </div>
        </dl>

        <svg className={s.chart} viewBox="0 0 1200 170" aria-hidden="true" focusable="false">
          <path className={s.base} d="M20 140H1180" />
          <path className={s.line} data-line d="M20 128L1170 24" />
          <circle className={s.start} cx="20" cy="128" r="6" />
          <circle className={s.end} data-end cx="1170" cy="24" r="10" />
          <text x="20" y="164" className={s.axis}>
            Mar 2025
          </text>
          <text x="1180" y="164" className={s.axis} textAnchor="end">
            Oct 2026
          </text>
        </svg>
      </div>
    </section>
  );
}
