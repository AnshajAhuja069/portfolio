"use client";

import { useEffect, useRef, useState } from "react";
import { BIRD, HEART, PixelSprite } from "./PixelSprite";
import s from "./Critters.module.css";

/**
 * A pixel bird that glides across the homepage now and then. Click it and
 * it loops, drops a pixel heart and zips off. Pointer-only fun: hidden from
 * assistive tech and never shown with reduced motion or in a hidden tab.
 */
export function Bird() {
  const [flight, setFlight] = useState<{ id: number; top: number; flip: boolean } | null>(null);
  const [spooked, setSpooked] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t: ReturnType<typeof setTimeout>;
    let id = 0;
    const schedule = (delay: number) => {
      t = setTimeout(() => {
        if (document.visibilityState === "visible") {
          id += 1;
          setSpooked(false);
          setFlight({ id, top: 14 + Math.random() * 40, flip: Math.random() < 0.5 });
        }
        schedule(20000 + Math.random() * 14000);
      }, delay);
    };
    schedule(7000);
    return () => clearTimeout(t);
  }, []);

  if (!flight) return null;

  const spook = () => {
    if (spooked) return;
    setSpooked(true);
    // Speed the remaining flight up: it zips off after the loop.
    ref.current?.getAnimations().forEach((a) => (a.playbackRate = 3));
  };

  return (
    <div
      key={flight.id}
      ref={ref}
      className={s.flight}
      data-flip={flight.flip || undefined}
      style={{ top: `${flight.top}vh` }}
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) setFlight(null);
      }}
      aria-hidden="true"
    >
      <div className={s.bird} data-spooked={spooked || undefined} data-cursor-hover onPointerDown={spook}>
        <PixelSprite className={`${s.frame} ${s.wingUp}`} rows={BIRD.up} palette={BIRD.palette} />
        <PixelSprite className={`${s.frame} ${s.wingDown}`} rows={BIRD.down} palette={BIRD.palette} />
        {spooked && <PixelSprite className={s.heart} rows={HEART.rows} palette={HEART.palette} />}
      </div>
    </div>
  );
}
