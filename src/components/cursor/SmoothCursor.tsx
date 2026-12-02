"use client";

import { useEffect, useRef } from "react";
import s from "./SmoothCursor.module.css";

const INTERACTIVE = "a, button, [role='button'], summary, label, select, [data-cursor-hover]";
/** Where the system cursor should stay: text entry, and the work covers
    (they show their own "View case study" pill). */
const NATIVE = "input, textarea, [contenteditable='true'], [data-tilt-host], dialog";

/**
 * A small outlined arrow that eases after the pointer and turns toward the
 * direction of travel; over links and buttons it fills with teal and grows.
 * Fine pointers only, never with reduced motion, and never over text
 * fields. Decorative: the native cursor semantics (and focus) are unchanged.
 * One rAF loop that only runs while the arrow is catching up.
 */
export function SmoothCursor() {
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = el.current;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!node || !mq.matches) return;
    const root = document.documentElement;
    root.classList.add("has-smooth-cursor");

    let x = -100,
      y = -100,
      tx = -100,
      ty = -100,
      angle = -18,
      raf = 0,
      shown = false;

    const tick = () => {
      const dx = tx - x;
      const dy = ty - y;
      x += dx * 0.28;
      y += dy * 0.28;
      const speed = Math.hypot(dx, dy);
      // Point along the movement when moving; settle back to a classic tilt.
      const target = speed > 2 ? (Math.atan2(dy, dx) * 180) / Math.PI + 90 : -18;
      let diff = ((target - angle + 540) % 360) - 180;
      if (speed <= 2) diff *= 0.6;
      angle += diff * 0.18;
      node.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg)`;
      raf = Math.abs(dx) + Math.abs(dy) > 0.2 || Math.abs(diff) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const run = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;
      if (!shown) {
        x = tx;
        y = ty;
        shown = true;
      }
      const t = e.target as Element | null;
      const native = Boolean(t?.closest?.(NATIVE));
      node.dataset.state = native ? "hidden" : t?.closest?.(INTERACTIVE) ? "hover" : "idle";
      run();
    };
    const onLeave = () => {
      node.dataset.state = "hidden";
    };
    const onDown = () => node.toggleAttribute("data-down", true);
    const onUp = () => node.toggleAttribute("data-down", false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-smooth-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div ref={el} className={s.cursor} data-state="hidden" aria-hidden="true">
      <svg viewBox="0 0 24 24" className={s.arrow} focusable="false">
        <path d="M12 2.5 20.5 21 12 16.8 3.5 21Z" />
      </svg>
    </div>
  );
}
