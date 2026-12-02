"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { PENGUIN, PixelSprite } from "./PixelSprite";
import s from "./Critters.module.css";

const LINES = [
  "Noot! Icebergs are kind of my thing.",
  "Brr. Keep scrolling, it gets warmer.",
  "Shh. I’m guarding these numbers.",
  "Peak is my cousin. Twice removed.",
  "Wheee! Belly slides are underrated.",
];

/**
 * A small pixel penguin that waddles along the top edge of the scale band.
 * Hover: it waves. Click or Enter: it belly-slides and says a line.
 * Reduced motion: it stands still; the click still works.
 */
export function Penguin() {
  const [line, setLine] = useState<string | null>(null);
  const [sliding, setSliding] = useState(false);
  const [side, setSide] = useState<"left" | "right">("right");
  const count = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const poke = (e: MouseEvent<HTMLButtonElement>) => {
    // Open the bubble towards the side with more room.
    const r = e.currentTarget.getBoundingClientRect();
    setSide(r.left + r.width / 2 < window.innerWidth / 2 ? "right" : "left");
    setLine(LINES[count.current % LINES.length]);
    count.current += 1;
    setSliding(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setSliding(false);
      timer.current = setTimeout(() => setLine(null), 2200);
    }, 900);
  };

  return (
    <div className={s.track}>
      <div className={s.walker}>
        <button
          type="button"
          className={s.penguin}
          data-sliding={sliding || undefined}
          onClick={poke}
          aria-label="Pixel penguin. Press for a surprise."
        >
          <span className={s.face}>
            <PixelSprite className={`${s.frame} ${s.stand}`} rows={PENGUIN.stand} palette={PENGUIN.palette} />
            <PixelSprite className={`${s.frame} ${s.wave}`} rows={PENGUIN.wave} palette={PENGUIN.palette} />
            <PixelSprite className={`${s.frame} ${s.slide}`} rows={PENGUIN.slide} palette={PENGUIN.palette} />
          </span>
        </button>
        {line && (
          <p className={s.bubble} data-side={side} role="status">
            {line}
          </p>
        )}
      </div>
    </div>
  );
}
