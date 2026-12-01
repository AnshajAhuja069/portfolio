"use client";

import { useRef, useState } from "react";
import s from "./Shot.module.css";

/**
 * "Zoom" button + native modal dialog with the full-resolution image.
 * <dialog> gives focus containment and Escape for free; focus returns to
 * the button when it closes. The large image only loads once opened.
 */
export function Zoom({ src, width, height, alt }: { src: string; width: number; height: number; alt: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [actual, setActual] = useState(false);

  const show = () => {
    setOpen(true);
    setActual(false);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" className={s.zoomBtn} onClick={show} aria-haspopup="dialog">
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path d="M9.5 2.5h4v4M6.5 13.5h-4v-4M13.5 2.5 9 7M2.5 13.5 7 9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>Zoom</span>
        <span className="sr-only"> image: {alt}</span>
      </button>
      <dialog
        ref={dialog}
        className={s.dialog}
        aria-label={`Zoomed image: ${alt}`}
        onClose={() => setOpen(false)}
      >
        <div className={s.dialogBar}>
          <p className={s.dialogAlt}>{alt}</p>
          <button type="button" className={s.dialogBtn} onClick={() => setActual((a) => !a)} aria-pressed={actual}>
            {actual ? "Fit to screen" : "Actual size"}
          </button>
          <button type="button" className={s.dialogBtn} onClick={close} autoFocus>
            Close
          </button>
        </div>
        <div className={s.dialogBody} data-actual={actual || undefined}>
          {open && (
            // A plain img on purpose: the zoom view wants the original file.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} width={width} height={height} alt="" decoding="async" />
          )}
        </div>
      </dialog>
    </>
  );
}
