"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import s from "./EasterEggs.module.css";

/**
 * Site-wide easter eggs, all opt-in and harmless:
 *  - The Konami code (↑ ↑ ↓ ↓ ← → ← → B A), or typing "peak" anywhere that
 *    isn't a text field, brings Peak (the Gamersberg mascot) peeking in.
 *  - A short note in the browser console for curious developers.
 * Escape, the close button or a click dismisses Peak. Reduced motion: Peak
 * simply appears, no slide.
 */
const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
const WORD = "peak";

let greeted = false;

export function EasterEggs() {
  const [open, setOpen] = useState(false);
  const [found, setFound] = useState<"konami" | "word">("word");
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!greeted) {
      greeted = true;
      console.log(
        "%cHi, fellow builder.%c\nYou opened the console, so here's a secret: type “peak” anywhere on the page.\nThe site is Next.js + CSS + a little GSAP. Want the real story? anshajahujaa@gmail.com",
        "font: 700 16px system-ui; color: #0e93a6",
        "font: 13px system-ui; color: inherit",
      );
    }

    let seq: string[] = [];
    let typed = "";
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (e.key === "Escape") return setOpen(false);
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;

      seq = [...seq, key].slice(-KONAMI.length);
      if (seq.join() === KONAMI.join()) {
        seq = [];
        setFound("konami");
        setOpen(true);
        return;
      }
      if (key.length === 1) {
        typed = (typed + key).slice(-WORD.length);
        if (typed === WORD) {
          typed = "";
          setFound("word");
          setOpen(true);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Auto-hide after a while; focus the close button so keyboard users can leave.
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus({ preventScroll: true });
    const t = setTimeout(() => setOpen(false), 9000);
    return () => clearTimeout(t);
  }, [open]);

  if (!open) return null;

  return (
    <div className={s.egg} role="status" aria-live="polite">
      <div className={s.bubble}>
        <p>
          {found === "konami"
            ? "Up, up, down, down… you’re one of us. Hi, I’m Peak, Gamersberg’s mascot."
            : "You called? I’m Peak. Anshaj drew me from an iceberg and an infinity mask."}
        </p>
        <button ref={closeRef} type="button" className={s.close} onClick={() => setOpen(false)}>
          Bye, Peak
        </button>
      </div>
      <Image
        className={s.peak}
        src="/images/work/brand-identity/peak-peek.webp"
        width={1117}
        height={1408}
        alt="Peak, the Gamersberg mascot, peeking up from the bottom of the screen."
        sizes="180px"
      />
    </div>
  );
}
