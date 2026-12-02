"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Pixel resolve for large headings marked [data-pixel]: the heading renders
 * through a pixelate filter that steps coarse → fine → crisp, once when it
 * scrolls into view and again on hover. The filter only changes how the
 * text is painted; the DOM text (and what screen readers read) never
 * changes. Off with reduced motion; browsers without SVG filters on HTML
 * simply show the crisp text.
 */
export function PixelHeadings() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-pixel]"));
    if (!els.length) return;

    const play = (el: HTMLElement) => {
      el.classList.remove("px-play");
      void el.offsetWidth; // restart the animation
      el.classList.add("px-play");
    };
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            play(e.target as HTMLElement);
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -15% 0px" },
    );
    const hover = (e: Event) => {
      const el = e.currentTarget as HTMLElement;
      // Replay unless a resolve is already running (finished ones linger).
      if (!el.getAnimations().some((a) => a.playState === "running")) play(el);
    };
    els.forEach((el) => {
      io.observe(el);
      el.addEventListener("pointerenter", hover);
    });
    return () => {
      io.disconnect();
      els.forEach((el) => el.removeEventListener("pointerenter", hover));
    };
  }, [pathname]);

  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        {[14, 8, 4].map((size) => (
          <filter key={size} id={`px-${size}`} x="0" y="0" width="100%" height="100%">
            {/* Sample one dot per cell, then grow it into a square block. */}
            <feFlood x={size / 2 - 1} y={size / 2 - 1} width="2" height="2" />
            <feComposite width={size} height={size} />
            <feTile result="grid" />
            <feComposite in="SourceGraphic" in2="grid" operator="in" />
            <feMorphology operator="dilate" radius={size / 2} />
          </filter>
        ))}
      </defs>
    </svg>
  );
}
