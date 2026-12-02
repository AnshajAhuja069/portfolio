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
  rest: [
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
  hello: [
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
};

export const CAT = {
  palette: { o: "#bb7954", s: "#dba67a", c: "#f3dcc0", e: "#262331", p: "#cc8d89" },
  rest: [
    "................",
    "..oo.....oo.....",
    "..oso...oso.....",
    "..osso.ossso....",
    "..osssssssso....",
    "..ssecsscess....",
    "..sssspsssss....",
    "...sscccsss.....",
    "....osssso......",
    "....osccsso..o..",
    "....osccsso..so.",
    "...oosccssoo.so.",
    "...ossccssso.so.",
    "...osssssssosso.",
    "...occosccooso..",
    "................",
  ],
  hello: [
    "................",
    "..oo.....oo.....",
    "..oso...oso.....",
    "..osso.ossso....",
    "..osssssssso....",
    "..seessseess....",
    "..sssspsssss....",
    "...sscccsss.....",
    "....osssso......",
    "....osccsso.....",
    "....osccsso...o.",
    "...oosccssoo.oso",
    "...ossccssso.sso",
    "...osssssssosso.",
    "...occosccooso..",
    "................",
  ],
};

export const FROG = {
  palette: { g: "#5e9990", l: "#8cb6a0", d: "#39776f", w: "#f5f2eb", e: "#182e31", p: "#d2a29c" },
  rest: [
    "................",
    "................",
    "...ggg....ggg...",
    "..gwwwg..gwwwg..",
    "..gwewg..gwewg..",
    "..gglggggllggg..",
    ".gllllllllllllg.",
    ".glplleellepllg.",
    "..gllllllllllg..",
    "...ggllllllgg...",
    "..gggllllllggg..",
    ".glggllllllgglg.",
    ".gldggllllggdlg.",
    ".dddggggggggddd.",
    "................",
    "................",
  ],
  hello: [
    "................",
    "................",
    "...ggg....ggg...",
    "..gwwwg..gwwwg..",
    "..gwewg..gwewg..",
    "..gglggggllggg..",
    ".gllllllllllllg.",
    ".glplllllllpllg.",
    "..gllleeeelllg..",
    "...ggllllllgg...",
    "..gggllllllggg..",
    ".glggllllllgglg.",
    ".gldggllllggdlg.",
    ".dddggggggggddd.",
    "................",
    "................",
  ],
};

export const FOX = {
  palette: { o: "#c47749", l: "#e8a76f", w: "#f3dfbd", k: "#302a31" },
  rest: [
    "................", "...o.....o......", "...oo...oo......", "...oko.okoo.....",
    "...olllollo.....", "...olklkllo.....", "....owwwwowo....", ".....owkwo..oo..",
    ".....olllo.olo..", ".....olllo.olo..", "....oollloollo..", "....ollwloollo..",
    "....ollwloowwo..", "....oolllowwo...", "....kk..kk......", "................",
  ],
  hello: [
    "................", "...o.....o......", "...oo...oo......", "...oko.okoo.....",
    "...olllollo.....", "...olklkllo.....", "....owwwwowo....", ".....owkwo......",
    ".....olllo...oo.", ".....olllo..olo.", "....oollloollo..", "....ollwloollo..",
    "....ollwloowwo..", "....oolllowwo...", "....kk..kk......", "................",
  ],
};

export const OWL = {
  palette: { b: "#8b7368", l: "#bca18a", w: "#ede1c7", k: "#252a34", y: "#d9aa63" },
  rest: [
    "................", "...bb......bb...", "...blbbbbbblb...", "...bllllllllb...",
    "..bwwwllwwwlb...", "..bwkwllwkwlb...", "..bwwwyywwwlb...", "...bllyylllb....",
    "..bbllllllbbb...", "..blblwwlblblb..", "..blblwwlblblb..", "...bblwwllbb....",
    "....blllllb.....", ".....bbbbb......", ".....y...y......", "................",
  ],
  hello: [
    "................", "...bb......bb...", "...blbbbbbblb...", "...bllllllllb...",
    "..bwwwllwwwlb...", "..bkkkllkkklb...", "..bwwwyywwwlb...", "...bllyylllb....",
    "..bbllllllbbb...", ".bblblwwlblblbb.", "..blblwwlblblb..", "...bblwwllbb....",
    "....blllllb.....", ".....bbbbb......", ".....y...y......", "................",
  ],
};

export const BEAVER = {
  palette: { b: "#8c6755", l: "#b58e6d", d: "#624b43", w: "#f3e8d5", k: "#292a2c", p: "#cd9d84" },
  rest: [
    "................", "....bb...bb.....", "...bllbbbllb....", "...blllllllb....",
    "...blkllkllb....", "...bllkklllb....", "....blppllb.....", "....blwwllb.....",
    ".....blllb......", "....blllllb.....", "...bblwllbb.dd..", "...bllwlllbdddd.",
    "...bllwlllbdddd.", "....bllllbbddd..", "....dd..dd......", "................",
  ],
  hello: [
    "................", "....bb...bb.....", "...bllbbbllb....", "...blllllllb....",
    "...blkllkllb....", "...bllkklllb....", "....blppllb.....", "....blwwllb.....",
    ".....blllb......", "..b.blllllb.....", "..bbblwllbb.dd..", "...bllwlllbdddd.",
    "...bllwlllbdddd.", "....bllllbbddd..", "....dd..dd......", "................",
  ],
};

export const PIGEON = {
  palette: { b: "#697f99", l: "#aebdcc", t: "#639a96", k: "#242c37", y: "#cf9b66", p: "#b77c78" },
  rest: [
    "................", "........bbb.....", ".......blllb....", ".......blklbyy..",
    ".......blllb....", ".......bttb.....", ".....bbbttb.....", "...bblllllb.....",
    "..bllbbblllb....", ".bllbbbblllb....", ".bbbbbbllllb....", "...bblllllb.....",
    ".....bbbbb......", "......p.p.......", ".....pp.pp......", "................",
  ],
  hello: [
    "................", "........bbb.....", ".......blllb....", ".......blklbyy..",
    "..bb...blllb....", "..blb..bttb.....", "..bllbbbttb.....", "...bblllllb.....",
    "..bllllllllb....", ".blllllllllb....", ".bbbbbbllllb....", "...bblllllb.....",
    ".....bbbbb......", "......p.p.......", ".....pp.pp......", "................",
  ],
};
