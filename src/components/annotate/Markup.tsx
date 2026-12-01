import type { CSSProperties } from "react";
import s from "./Markup.module.css";

export type MarkupBox = {
  /** Number shown in the pin; matches the caption or note list. */
  n: number;
  /** Position and size as a percentage of the image. */
  top: number;
  left: number;
  width: number;
  height: number;
  /** Short text for assistive tech is in the caption; this is a tooltip. */
  label?: string;
  tone?: "mark" | "quiet";
  /** Which corner the pin sits on (default top-right). */
  pin?: "tr" | "tl" | "br" | "bl";
};

/**
 * Red-pen selection boxes and numbered pins drawn over a screenshot. Purely
 * visual (aria-hidden): the meaning lives in the numbered caption or list
 * next to the image. Draws in once with CSS; static with reduced motion.
 */
export function Markup({
  boxes,
  connect,
  className,
  delay = 0,
}: {
  boxes: MarkupBox[];
  /** Draw a dashed connector from box n[0] to box n[1]. */
  connect?: [number, number];
  className?: string;
  /** Extra delay before drawing, in ms. */
  delay?: number;
}) {
  const from = connect && boxes.find((b) => b.n === connect[0]);
  const to = connect && boxes.find((b) => b.n === connect[1]);

  return (
    <div className={`${s.layer} ${className ?? ""}`} aria-hidden="true" style={{ "--delay": `${delay}ms` } as CSSProperties}>
      {from && to && (
        <svg className={s.connector} viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
          <path
            d={`M${from.left + from.width * 0.55} ${from.top + from.height} C ${from.left + from.width * 0.55} ${
              (from.top + from.height + to.top) / 2
            }, ${to.left + to.width * 0.3} ${(from.top + from.height + to.top) / 2}, ${to.left + to.width * 0.3} ${to.top}`}
          />
        </svg>
      )}
      {boxes.map((b, i) => (
        <span
          key={b.n}
          className={`${s.box} ${b.tone === "quiet" ? s.quiet : ""}`}
          data-pin={b.pin ?? "tr"}
          title={b.label}
          style={
            {
              top: `${b.top}%`,
              left: `${b.left}%`,
              width: `${b.width}%`,
              height: `${b.height}%`,
              "--i": i,
            } as CSSProperties
          }
        >
          <i className={s.h} data-c="tl" />
          <i className={s.h} data-c="tr" />
          <i className={s.h} data-c="bl" />
          <i className={s.h} data-c="br" />
          <b className={s.pinDot}>{b.n}</b>
        </span>
      ))}
    </div>
  );
}
