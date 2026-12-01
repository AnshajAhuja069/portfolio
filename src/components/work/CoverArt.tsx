import Image from "next/image";
import type { CSSProperties } from "react";
import type { Cover } from "@/content/projects";
import s from "./CoverArt.module.css";

/**
 * Static, CSS-only cover composition built from real screens. The frame
 * reserves its aspect ratio, so nothing shifts while images load.
 */
export function CoverArt({
  cover,
  sizes,
  priority = false,
  variant = "card",
}: {
  cover: Cover;
  sizes: string;
  priority?: boolean;
  variant?: "card" | "feature";
}) {
  const plate =
    cover.kind === "identity" ? "var(--p-brand)" : "plate" in cover && cover.plate ? cover.plate : "var(--paper-3)";
  const style = { "--plate": plate } as CSSProperties;

  if (cover.kind === "identity") {
    return (
      <div className={`${s.art} ${s[variant]} ${s.identity}`} style={style} role="img" aria-label={cover.alt}>
        <span className={s.waterline} aria-hidden="true" />
        <Image
          className={s.logo}
          src="/images/work/brand-identity/gamersberg-logo.png"
          width={457}
          height={408}
          alt=""
          sizes="(max-width: 760px) 30vw, 220px"
          priority={priority}
        />
        <Image
          className={s.peak}
          src="/images/work/brand-identity/peak-rocket.webp"
          width={1030}
          height={1527}
          alt=""
          sizes="(max-width: 760px) 34vw, 260px"
          priority={priority}
        />
      </div>
    );
  }

  if (cover.kind === "screenshots") {
    return (
      <div className={`${s.art} ${s[variant]}`} style={style} role="img" aria-label={cover.alt}>
        <Window className={s.back}>
          <Image src={cover.desktop.src} width={cover.desktop.width} height={cover.desktop.height} alt="" sizes={sizes} priority={priority} quality={75} />
        </Window>
        <span className={s.phone}>
          <Image
            src={cover.mobile.src}
            width={cover.mobile.width}
            height={cover.mobile.height}
            alt=""
            sizes="(max-width: 760px) 26vw, 220px"
            priority={priority}
            quality={75}
          />
        </span>
      </div>
    );
  }

  if (cover.kind === "dashboard") {
    return (
      <div className={`${s.art} ${s[variant]}`} style={style} role="img" aria-label={cover.alt}>
        <Window className={s.back}>
          <Image src={cover.back.src} width={cover.back.width} height={cover.back.height} alt="" sizes={sizes} priority={priority} quality={75} />
        </Window>
        <Window className={s.front}>
          <Image
            src={cover.front.src}
            width={cover.front.width}
            height={cover.front.height}
            alt=""
            sizes="(max-width: 760px) 60vw, 520px"
            priority={priority}
            quality={75}
          />
        </Window>
      </div>
    );
  }

  if (cover.kind === "image") {
    return (
      <div className={`${s.art} ${s[variant]}`} style={style}>
        <Window className={s.back}>
          <Image src={cover.desktop.src} width={cover.desktop.width} height={cover.desktop.height} alt={cover.alt} sizes={sizes} priority={priority} quality={75} />
        </Window>
      </div>
    );
  }

  return <div className={`${s.art} ${s[variant]}`} style={style} role="img" aria-label={cover.alt} />;
}

function Window({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`${s.window} ${className ?? ""}`}>
      <span className={s.bar} aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className={s.screen}>{children}</span>
    </span>
  );
}
