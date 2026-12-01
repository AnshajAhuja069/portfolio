import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Markup, type MarkupBox } from "@/components/annotate/Markup";
import { Zoom } from "./Zoom";
import s from "./Shot.module.css";

export type ShotImage = { src: string; width: number; height: number };

/**
 * A real screen in a frame that matches where it came from (phone, browser
 * window or artwork plate), with optional red-pen markup and a zoom view.
 * Served at quality 90: these are dense interfaces with small text.
 */
export function Shot({
  image,
  alt,
  frame,
  url,
  plate,
  sizes,
  markup,
  connect,
  zoom = true,
  priority = false,
  maxWidth,
  className,
}: {
  image: ShotImage;
  alt: string;
  frame: "phone" | "browser" | "art" | "crop";
  url?: string;
  plate?: string;
  sizes: string;
  markup?: MarkupBox[];
  connect?: [number, number];
  zoom?: boolean;
  priority?: boolean;
  /** CSS max-width for the frame, e.g. "320px". */
  maxWidth?: string;
  className?: string;
}) {
  const img = (
    <Image
      src={image.src}
      width={image.width}
      height={image.height}
      alt={alt}
      sizes={sizes}
      quality={90}
      priority={priority}
      className={s.img}
    />
  );

  const inner: ReactNode = (
    <div className={s.screen}>
      {img}
      {markup && <Markup boxes={markup} connect={connect} />}
    </div>
  );

  const style = { "--max": maxWidth, "--plate": plate } as CSSProperties;

  return (
    <div className={`${s.frame} ${s[frame]} ${className ?? ""}`} style={style}>
      {frame === "browser" && (
        <div className={s.chrome} aria-hidden="true">
          <span className={s.lights}>
            <i />
            <i />
            <i />
          </span>
          {url && <span className={s.address}>{url}</span>}
        </div>
      )}
      {inner}
      {zoom && <Zoom src={image.src} width={image.width} height={image.height} alt={alt} />}
    </div>
  );
}
