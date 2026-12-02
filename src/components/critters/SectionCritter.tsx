"use client";

import { useEffect, useId, useRef, useState } from "react";
import { BEAVER, CAT, FOX, FROG, OWL, PENGUIN, PIGEON, PixelSprite } from "./PixelSprite";
import s from "./SectionCritter.module.css";

const ANIMALS = {
  cat: { sprite: CAT, note: "Curiosity starts here.", description: "A curious companion for the introduction." },
  fox: { sprite: FOX, note: "Follow the work.", description: "Follow the fox’s trail through the case studies." },
  frog: { sprite: FROG, note: "Small leaps. New worlds.", description: "A little leap into experiments beyond product work." },
  owl: { sprite: OWL, note: "Look beneath the surface.", description: "Press to trace the interface layers and their explanations." },
  penguin: { sprite: PENGUIN, note: "Bigger picture. Shared effort.", description: "An iceberg companion for Gamersberg’s platform-wide growth, across the whole team’s work." },
  beaver: { sprite: BEAVER, note: "Think. Make. Refine.", description: "Press to follow the Product, Design and Engineering loop." },
  pigeon: { sprite: PIGEON, note: "Every collaboration starts with hello.", description: "A messenger beside the contact section. Press to highlight the email address." },
} as const;

export type CritterKind = keyof typeof ANIMALS;

/** A local, visitor-triggered interaction. No travel, idle loops or global timers. */
export function SectionCritter({ animal, className = "", align = "start" }: {
  animal: CritterKind;
  className?: string;
  align?: "start" | "end";
}) {
  const id = useId();
  const [awake, setAwake] = useState(false);
  const [greeting, setGreeting] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const { sprite, note, description } = ANIMALS[animal];

  useEffect(() => () => clearTimeout(timer.current), []);

  const greet = () => {
    clearTimeout(timer.current);
    setAwake(true);
    setGreeting((n) => n + 1);
    timer.current = setTimeout(() => setAwake(false), 2600);
  };

  return (
    <div className={`${s.perch} ${className}`} data-critter={animal} data-awake={awake || undefined} data-align={align}>
      <Habitat animal={animal} />
      <button
        type="button"
        className={s.animal}
        onClick={greet}
        aria-label={`Say hello to the pixel ${animal}`}
        aria-describedby={id}
      >
        <span className={s.sprite} key={greeting}>
          <PixelSprite className={s.rest} rows={sprite.rest} palette={sprite.palette} />
          <PixelSprite className={s.hello} rows={sprite.hello} palette={sprite.palette} />
        </span>
        <span className={s.spark} aria-hidden="true">+</span>
      </button>
      <span id={id} className="sr-only">{description}</span>
      <span className={s.caption} aria-hidden="true">{note}</span>
      <span className="sr-only" role="status">{awake ? note : ""}</span>
    </div>
  );
}

/** A few stepped shapes ground each animal in the section it belongs to. */
function Habitat({ animal }: { animal: CritterKind }) {
  return (
    <svg className={s.habitat} viewBox="0 0 96 48" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      <path className={s.ground} d="M4 44H92" />
      {animal === "cat" && <path d="M64 28h14v12H64zM78 30h4v7h-4M66 24v-5m7 5v-7" />}
      {animal === "fox" && <path d="M56 42h5v-2h5m4-5h5v-2h5m4-5h5" />}
      {animal === "frog" && <path d="M8 42h17v-3H8zM44 42h16v-3H44zM77 39h13v-3H77z" />}
      {animal === "owl" && <path d="M58 40h27v-6H58zM62 30h27v-6H62zM66 20h27v-6H66z" />}
      {animal === "penguin" && <path className={s.ice} d="M4 44v-4h5v-4h5v-4h5v-4h6v4h5v4h5v4h8v4zM48 44v-4h6v-5h5v-6h6v6h5v5h7v4z" />}
      {animal === "beaver" && <path d="M58 40h30v-6H58zM62 31h24v-6H62zM66 22h16v-6H66z" />}
      {animal === "pigeon" && <g className={s.letter}><path d="M60 27h25v15H60zM60 27l12 9 13-9" /></g>}
    </svg>
  );
}
