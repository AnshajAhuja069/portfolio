"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import s from "./LoopDiagram.module.css";

type Step = { place: string; text: string };

/**
 * Signature motion for Community Servers: the Discord → Gamersberg → tool →
 * Discord loop, and the same journey inside one server. The ordered list is
 * the accessible content; the drawing is decorative. The orbit only runs
 * while on screen, can be paused, and is static with reduced motion.
 */
export function LoopDiagram({ steps }: { steps: Step[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"before" | "after">("before");
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = visible && !paused;

  return (
    <div ref={root} className={s.wrap} data-mode={mode} data-running={running || undefined}>
      <div className={s.controls}>
        <div className={s.segment} role="group" aria-label="Show the journey">
          <button type="button" aria-pressed={mode === "before"} onClick={() => setMode("before")}>
            Before: two apps
          </button>
          <button type="button" aria-pressed={mode === "after"} onClick={() => setMode("after")}>
            After: one server
          </button>
        </div>
        <button type="button" className={s.pause} onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
          {paused ? "Play motion" : "Pause motion"}
        </button>
      </div>

      <div className={s.stage}>
        <div className={s.art} aria-hidden="true">
          {mode === "before" ? <BeforeArt /> : <AfterArt />}
        </div>

        <div className={s.text}>
          {mode === "before" ? (
            <>
              <p className={`label ${s.modeLabel}`}>Before · every trade</p>
              <ol className={s.steps}>
                {steps.map((st, i) => (
                  <li key={i} style={{ "--i": i } as CSSProperties}>
                    <b>{st.place}</b> {st.text}
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <>
              <p className={`label ${s.modeLabel}`}>After · inside one server</p>
              <ol className={s.steps}>
                <li style={{ "--i": 0 } as CSSProperties}>
                  <b>Chat</b> Talk about the trade in the game’s community.
                </li>
                <li style={{ "--i": 1 } as CSSProperties}>
                  <b>Products</b> Open stock, trading or the wiki as channels in the same server.
                </li>
                <li style={{ "--i": 2 } as CSSProperties}>
                  <b>Identity</b> One Gamersberg profile: ratings, trades and decorations travel with you.
                </li>
              </ol>
            </>
          )}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {mode === "before" ? "Showing the journey before: two apps." : "Showing the journey after: one server."}
      </p>
    </div>
  );
}

function BeforeArt() {
  return (
    <svg viewBox="0 0 320 300" className={s.svg} focusable="false">
      <circle cx="160" cy="150" r="104" className={s.track} />
      <g className={s.orbit}>
        <circle cx="160" cy="46" r="9" className={s.dot} />
      </g>
      <Station x={160} y={46} label="Discord" sub="talk" i={0} />
      <Station x={250} y={202} label="Gamersberg" sub="log in, find game" i={1} />
      <Station x={70} y={202} label="Tool" sub="values · stock" i={2} />
      <text x="160" y="146" className={s.center}>
        repeat
      </text>
      <text x="160" y="166" className={s.center}>
        every trade
      </text>
    </svg>
  );
}

function Station({ x, y, label, sub, i }: { x: number; y: number; label: string; sub: string; i: number }) {
  const w = Math.max(label.length, sub.length) * 7.4 + 26;
  return (
    <g className={s.station} style={{ "--i": i } as CSSProperties}>
      <rect x={x - w / 2} y={y - 22} width={w} height={44} rx="8" />
      <text x={x} y={y - 3} className={s.stationLabel}>
        {label}
      </text>
      <text x={x} y={y + 13} className={s.stationSub}>
        {sub}
      </text>
    </g>
  );
}

function AfterArt() {
  return (
    <svg viewBox="0 0 320 300" className={s.svg} focusable="false">
      <rect x="20" y="30" width="280" height="240" rx="14" className={s.server} />
      <rect x="20" y="30" width="34" height="240" rx="14" className={s.rail} />
      <circle cx="37" cy="58" r="9" className={s.railIcon} />
      <circle cx="37" cy="86" r="9" className={s.railIconQuiet} />
      <circle cx="37" cy="114" r="9" className={s.railIconQuiet} />
      <text x="68" y="62" className={s.group}>
        IMPORTANT
      </text>
      <rect x="66" y="70" width="80" height="8" rx="4" className={s.line} />
      <text x="68" y="104" className={`${s.group} ${s.groupHot}`}>
        PRODUCTS
      </text>
      <g className={s.products}>
        <rect x="66" y="112" width="80" height="18" rx="5" className={s.product} />
        <text x="74" y="125" className={s.productText}>
          # stock
        </text>
        <rect x="66" y="134" width="80" height="18" rx="5" className={s.product} />
        <text x="74" y="147" className={s.productText}>
          # trading
        </text>
        <rect x="66" y="156" width="80" height="18" rx="5" className={s.product} />
        <text x="74" y="169" className={s.productText}>
          # wiki
        </text>
      </g>
      <text x="68" y="196" className={s.group}>
        GENERAL
      </text>
      <rect x="66" y="204" width="80" height="18" rx="5" className={s.productActive} />
      <text x="74" y="217" className={s.productText}>
        # general-chat
      </text>
      <line x1="158" y1="30" x2="158" y2="270" className={s.divider} />
      <g className={s.chat}>
        <rect x="170" y="60" width="96" height="14" rx="7" className={s.bubble} />
        <rect x="170" y="84" width="72" height="14" rx="7" className={s.bubble} />
        <rect x="170" y="108" width="110" height="14" rx="7" className={s.bubbleMine} />
        <rect x="170" y="132" width="84" height="14" rx="7" className={s.bubble} />
      </g>
      <rect x="168" y="236" width="120" height="22" rx="8" className={s.composer} />
      <g className={s.hop}>
        <circle cx="146" cy="121" r="7" className={s.dot} />
      </g>
    </svg>
  );
}
