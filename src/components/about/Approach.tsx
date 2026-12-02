"use client";

import { useRef } from "react";
import Link from "next/link";
import { profile } from "@/content/profile";
import { resume } from "@/content/resume";
import { gsap, useGSAP } from "@/lib/gsap";
import { lineReveal } from "@/lib/lineReveal";
import { ArrowRight } from "@/components/ArrowRight";
import { SectionCritter } from "@/components/critters/SectionCritter";
import s from "./Approach.module.css";

/** Most recent roles first; the full journey lives on /resume. */
const roles = resume.journey
  .filter((stop) => stop.kind === "work")
  .reverse()
  .slice(0, 3);

/**
 * "How I work": product, design and engineering as one loop, a line on data
 * and cloud stated as working knowledge, and the latest roles. Content is
 * static and fully visible; motion only adds a reveal.
 */
export function Approach() {
  const root = useRef<HTMLElement>(null);
  const { approach } = profile;

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const undo = lineReveal(gsap.utils.toArray<HTMLElement>("[data-split]", el));
        // 3D: each card stands up from the floor as it scrolls in, like a
        // row of tiles being flipped. Scrubbed, so it follows the scroll.
        const wide = window.matchMedia("(min-width: 900px)").matches;
        gsap.utils.toArray<HTMLElement>("[data-pillar]", el).forEach((pillar, i) =>
          gsap.fromTo(
            pillar,
            { rotateX: -72, y: 60, z: -80, opacity: 0, transformOrigin: "50% 100%" },
            {
              rotateX: 0,
              y: 0,
              z: 0,
              opacity: 1,
              ease: "power2.out",
              // Side by side on desktop (staggered); stacked on phones, where each
              // card should be upright well before it reaches the middle.
              scrollTrigger: wide
                ? { trigger: pillar, start: `top ${96 - i * 4}%`, end: `top ${62 - i * 4}%`, scrub: 0.6 }
                : { trigger: pillar, start: "top 100%", end: "top 76%", scrub: 0.4 },
            },
          ),
        );
        return undo;
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="approach" className={s.approach} aria-labelledby="approach-title" data-surface="paper">
      <div className={`container ${s.inner}`}>
        <header className={s.head}>
          <p className="eyebrow">{approach.eyebrow}</p>
          <h2 id="approach-title" className={`display ${s.title}`} data-split data-pixel>
            {approach.title}
          </h2>
        </header>

        <div className={s.build}>
          <SectionCritter animal="beaver" className={s.approachPet} align="end" />
          <ol className={s.pillars} role="list" data-pillars>
            {approach.pillars.map((p, i) => (
              <li key={p.title} className={s.pillar} data-pillar>
                <span className={s.num} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className={s.pillarTitle}>{p.title}</h3>
                <p className={s.body}>{p.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <p className={s.data}>{approach.data}</p>

        <div className={s.roles}>
          <h3 className={s.rolesTitle}>Experience</h3>
          <ul className={s.roleList} role="list">
            {roles.map((r) => (
              <li key={r.id} className={s.role}>
                <span className={s.roleTitle}>{r.title}</span>
                <span className={s.roleOrg}>
                  {r.org} · {r.period}
                </span>
              </li>
            ))}
          </ul>
          <Link href="/resume" className={s.more} data-magnetic>
            Full journey and resume
            <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
