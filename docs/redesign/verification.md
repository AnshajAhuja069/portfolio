# Verification — 1 Dec 2026

Windows 11, Node 22.11, Microsoft Edge 158 (Chromium) via Playwright and
Lighthouse 12.8.2. **Lab only, emulated devices.** Not tested: Safari/WebKit,
Firefox, real phones, screen readers. No field (real-user) data exists for
this site, so nothing here is a Core Web Vitals field result.

## Checks

| Check | Result |
| --- | --- |
| `npm run lint` | Pass (untracked local folders `outputs/`, `diwali-invitation/`, `tmp/`, `test-results/` are now ignored; they failed lint before and are not part of the site) |
| `npm run typecheck` | Pass |
| `npm run build` | Pass, all routes prerendered |
| Playwright (`tests/smoke.spec.ts`, `tests/guide.spec.ts`), desktop 1440 + mobile 390 touch | **87 passed**, 9 skipped (desktop-only checks in the mobile project) |
| Horizontal overflow sweep: 8 routes × 320/360/390/768/1024/1440 | None |

The `NoFallbackError` lines in the test server log come from the intentional
404 requests (`/work/not-a-project`).

## Before / after (Lighthouse, lab)

Before = `main` (bc0ba3f) on :3200; after = this branch on :3100. Runs were
interleaved on the same machine; key pages twice each (median of 2), others
once. Mobile = Lighthouse default (simulated slow 4G, 4× CPU).

| Page | Perf | A11y | LCP | TBT | CLS | JS KB | Total KB |
|---|---|---|---|---|---|---|---|
| Home, mobile | 87 → 85 | 100 → 100* | 3.81s → 3.85s | 142 → 192 ms | 0 → 0 | 230 → 240 | 461 → 470 |
| Home, desktop | 100 → 100 | 100 → 100 | 0.76s → 0.80s | 6 → 15 ms | 0 → 0 | 230 → 240 | 491 → 463 |
| Community Servers, mobile | 88 → 90 | 100 → 100 | 3.63s → 3.45s | 62 → 39 ms | 0.06 → 0.06 | 244 → 248 | 428 → 420 |
| Community Servers, desktop | 100 → 100 | 97 → 100 | 0.74s → 0.75s | 0 → 0 ms | 0.01 → 0.01 | 244 → 248 | 479 → 457 |
| Resume, mobile | 88 → 88 | 100 → 100 | 3.44s → 3.44s | 200 → 194 ms | 0 → 0 | 230 → 240 | 381 → 388 |
| Resume, desktop | 100 → 100 | 100 → 100 | 0.73s → 0.76s | 5 → 6 ms | 0 → 0 | 230 → 240 | 381 → 388 |
| CMS, mobile | 90 → 90 | 100 → 100 | 3.52s → 3.55s | 47 → 52 ms | 0.06 → 0.06 | 244 → 248 | 411 → 421 |
| Brand, mobile | 90 → 90 | 100 → 100 | 3.55s → 3.52s | 66 → 40 ms | 0 → 0.06 | 244 → 248 | 399 → 422 |

\* The run flagged `label-content-name-mismatch` on the "Explore the project"
link; fixed after the run (the name now starts with the visible text).

Reading it: performance held. The homepage gains two motion sections for
+10 KB JS and about +50 ms TBT under throttling; case studies are equal or
slightly faster. **Mobile LCP is about 3.4–3.9 s on every page, before and
after**, so the 2.5 s target is not met. The LCP element is hero/intro text,
so the delay comes from the shared JS and the two self-hosted fonts in
Lighthouse's simulated slow-4G, not from images. Ways to close it, if wanted:
drop a font weight or subset, defer the guide until idle, or lazy-hydrate
the gallery motion.

## Interaction latency (lab proxy for INP)

Event Timing API, 390px touch viewport, 4× CPU throttle; worst single
interaction per page.

| Page and interactions | Before | After |
| --- | --- | --- |
| Home: theme toggle ×2, mascot tap, nav anchor | 128 ms | 176 ms |
| Community Servers: loop toggle*, reply demo, send, zoom* | 152 ms | 160 ms |

\* Not present before. Both stay under 200 ms. The slowest is the theme
switch (view transition and confetti).

## Accessibility and motion (manual + automated)

- Keyboard: skip link first, then wordmark; zoom dialog traps focus, Escape closes and returns focus; reply demo works with buttons and Esc; the Peak Easter egg focuses its close button and Escape dismisses it.
- Reduced motion: hero colour field off, exploded view static (no sticky track), counters show final numbers, loop diagram static with its Pause control hidden; content fully visible.
- Moving content: the loop diagram has Pause and stops off-screen; the scale band's light sweep is a slow background gradient.
- Contrast: base palette unchanged from the previous site; new case-study tokens computed (lowest small-text pair 4.6:1).

## Screens

`docs/redesign/screens/` (production build, 1440×900 and 390×844 emulation).

## Round 3 (stacked deck, dark refresh) — same day

- Tests: 88 (one added: the sticky deck keeps every "Read case study" inside the viewport at 1024×768 and 1440×900). Lint, typecheck, build pass. Overflow sweep clean at all six widths.
- Homepage Lighthouse after the change, quiet machine: **mobile 82 / 84 / 85** (TBT 203–263 ms, LCP 3.87–3.95 s), **desktop 100 / 100** (TBT 22 ms, CLS 0). Two earlier runs taken straight after the test suite scored 77 and 71; re-running on an idle machine showed that was load, not the change (the deck code only runs at ≥1000px).
- Known: the guide's returning-visitor bubble (5 s) and first-visit welcome (16 s) sit bottom-right and can briefly cover a card's "Read case study" button, as they could before.
