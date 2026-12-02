/**
 * Draws pixel art from a character map with crisp edges, so it stays sharp
 * at any size. '.' is transparent.
 */
export function PixelSprite({
  rows,
  palette,
  className,
}: {
  rows: string[];
  palette: Record<string, string>;
  className?: string;
}) {
  const w = rows[0]?.length ?? 0;
  // One path per colour (runs of cells merged), so a sprite is a handful of
  // elements instead of hundreds of rects: cheap to render and hydrate.
  const paths: Record<string, string> = {};
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const c = row[x];
      let run = 1;
      while (x + run < row.length && row[x + run] === c) run++;
      if (c !== ".") paths[c] = (paths[c] ?? "") + `M${x} ${y}h${run}v1h-${run}z`;
      x += run;
    }
  });
  return (
    <svg
      className={className}
      viewBox={`0 0 ${w} ${rows.length}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {Object.entries(paths).map(([c, d]) => (
        <path key={c} d={d} fill={palette[c]} />
      ))}
    </svg>
  );
}

/* ---------- Sprites ---------- */

export const PENGUIN = {
  palette: { k: "#16202e", w: "#f5f2eb", e: "#0a0d13", y: "#f2c14e", t: "#3fd0d6" },
  // Standing, facing right. 't' is a teal scarf (the brand colour).
  stand: [
    "....kkkk....",
    "...kkkkkk...",
    "..kkkkwekk..",
    "..kkkkwwkyy.",
    "..kkkwwwkk..",
    ".tttttttttt.",
    "kkkwwwwwwkk.",
    "kkkwwwwwwwkk",
    ".kkwwwwwwkk.",
    ".kkwwwwwwkk.",
    "..kkwwwwkk..",
    "...kkkkkk...",
    "..yyy..yyy..",
  ],
  // One flipper raised (hover wave).
  wave: [
    "....kkkk....",
    "...kkkkkk...",
    "..kkkkwekk..",
    "..kkkkwwkyy.",
    "..kkkwwwkk.k",
    ".tttttttttkk",
    "kkkwwwwwwkk.",
    ".kkwwwwwwwk.",
    ".kkwwwwwwkk.",
    ".kkwwwwwwkk.",
    "..kkwwwwkk..",
    "...kkkkkk...",
    "..yyy..yyy..",
  ],
  // Belly slide.
  slide: [
    "..............",
    "..............",
    "..............",
    "..............",
    "..............",
    "..............",
    "........kkkk..",
    "..kkkkkkkwekk.",
    "yykkwwwwwwwwyy",
    "y.kwwwwwwwwk.y",
    "..kkkkwwwwkt..",
    "....kkkkkkkt..",
    "..............",
  ],
};

export const BIRD = {
  palette: { b: "#0e93a6", w: "#0b7383", l: "#d8ecff", e: "#0a0d13", k: "#f2c14e" },
  up: [
    "....ww........",
    "...www........",
    "..www....bbb..",
    ".bbbbbbbbbebk.",
    "bbllllllbbbbkk",
    ".bllllllbbb...",
    "..bbbbbbb.....",
  ],
  down: [
    "..............",
    "..............",
    ".........bbb..",
    ".bbbbbbbbbebk.",
    "bbllwwwwbbbbkk",
    ".blwwwwwbbb...",
    "..bwwwbbb.....",
  ],
};

export const HEART = {
  palette: { r: "#3fd0d6" },
  rows: [".r.r.", "rrrrr", "rrrrr", ".rrr.", "..r.."],
};
