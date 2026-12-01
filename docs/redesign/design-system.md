# Design system — Dec 2026 redesign

**Direction (after Anshaj's review):** keep the original identity — warm
paper, ink, the teal/cyan accent, the illustrated face mascot, the hero and
the corner guide — and push the homepage further with 3D and scroll-driven
motion. The new, evidence-first case-study *structure* is kept and re-skinned
in that palette.

An earlier pass ("annotated editorial": Bricolage Grotesque, red-pen accent,
no guide) was built and rejected; it is not in the code.

## Tokens

Base palette: `src/styles/tokens.css` (light theme unchanged from the previous site; dark theme refreshed to deep navy `#0b1018` with cooler greys and a teal hero glow):
paper `#f5f2eb`, ink `#171717`, accent teal `#0e93a6`, accent-text `#0b7383`,
accent-bright `#3fd0d6`; dark theme paper `#11151d`. Fonts: Archivo (display)
and Inter (text) via `next/font`.

Case-study layer appended to the same file (names avoid the base tokens,
whose `--paper-2` / `--ink-3` mean something else):

| Token | Light | Dark | Contrast / use |
| --- | --- | --- | --- |
| `--panel` | #eeeae1 | #1b212c | raised boxes; accent-text on it 4.6:1 |
| `--panel-2` | #e3ddd0 | #242b38 | deeper fills, no small text |
| `--ink-soft` | #6b665e | #8f8a82 | labels; 5.1:1 on paper, 5.3:1 dark |
| `--line-strong` | ink 28% | paper 30% | borders |
| `--on-accent` | #171717 | same | text on teal (4.9:1) and on accent-bright (9.6:1) |
| `--font-mono` | system mono | — | figure numbers, labels (no download) |
| `--t-*`, `--s-*` | fluid type and 4px spacing scales | | |

Utilities in `globals.css`: `.container-case` (1280px reading width),
`.label`, `.link`, `.btn`, `.btn-ghost`, `.chip`.

Every single-column grid in the case-study CSS uses `minmax(0, 1fr)` so wide
tables never stretch a phone layout (found by the overflow sweep).

## Homepage

| Section | What it does | Motion |
| --- | --- | --- |
| Hero (restored) | "Thoughtfully designed. Carefully built.", roles cycle **Product Designer → UI/UX Designer → UX Engineer**, face mascot in the disc | Teal colour field grows from the mascot and inverts the headline (CSS-sticky stage, scrubbed) |
| Selected work | Dark gallery, crossing tapes (design-led words), 3D ice crystals; each project on a lit panel with a teal edge-light; **Wider team** next to My contribution | **3D stacked deck** on large screens (cards stick, the covered one tilts back, shrinks and dims), covers swing in from an angle, clip reveal, parallax, pointer tilt with a light sheen. Phones keep the simpler flow. |
| **A community, taken apart** (new) | The real Community Servers desktop screen split into its regions (rail, channels, conversation, members, tools, reply) with a numbered legend and a link to the case study | **3D exploded view**: tilts to isometric, then lifts each layer in turn; legend lights up in step |
| **Scale, with context** (new) | 200K → 1.5M+ registered users, 50K+ Android downloads, with the qualification beside them | Count-up figures; a two-point line draws from Mar 2025 to Oct 2026 (no invented data in between) |
| How I work (restored + 3D) | Product / Design / Engineering, tools line, latest roles, link to the resume | Cards **flip up in 3D** as they scroll in |
| Contact (restored) | Email + copy, phone, LinkedIn, GitHub, resume; talking mascot | Heading reveal, mascot pops in |

### Motion details for the new pieces

| | Exploded view | Scale band | 3D cards |
| --- | --- | --- | --- |
| Trigger | Scroll (scrubbed) | In view, once | Scroll (scrubbed) |
| Large screens | CSS-sticky stage in a 260vh track; no pinning | — | Staggered per column |
| Phones / short screens | No sticky: explodes as it passes through, smaller lift | Same | Upright by 76% of the viewport |
| Reduced motion | Static exploded view, no track | Final numbers, no count | Static cards |
| No JavaScript | Final exploded state is the CSS default | Final numbers are server-rendered | Visible |
| Cost | One screenshot (same `src`/`sizes`, downloaded once), transforms only, GSAP already on the page | ~1KB | transforms only |

The section clips horizontal overflow (`overflow-x: clip`) because 3D layers
and tilted cards overhang before they settle.

## Easter eggs

- Mascot: clicks count up to lines at 3, 6, 10 (dizzy spin) and 15; it waves, winks and blushes; it wears a party hat in dark mode.
- Theme toggle: confetti when the lights go off; the new theme grows from the button.
- **New:** the Konami code (↑ ↑ ↓ ↓ ← → ← → B A) or typing "peak" anywhere brings Peak peeking up from the bottom-left. Escape or "Bye, Peak" closes it; it hides itself after 9s.
- **New:** a short note for developers in the browser console.

## The guide asks a question per section

`src/content/guide.ts`: every homepage section and every case-study section
(both templates, keyed by `#<id>-title`, with per-project overrides) has a
line ending in a question. The tour now has seven steps, including the
exploded view, and its scale line carries the "platform-wide" qualification.

## Case studies

Structure from the redesign is unchanged: header → "At a glance" →
showcase with markup → sticky "On this page" → numbered sections with
descriptive headings → ownership → outcome → next. Community Servers is a
10-section long-form page with the loop diagram, zoomable annotated screens
and the reply demo (portfolio recreation). Markup boxes and pins use
accent-bright so they read on dark screenshots.

## Research basis

| Source | Used for |
| --- | --- |
| [NN/g, 5 Steps to Creating a UX-Design Portfolio](https://www.nngroup.com/articles/ux-design-portfolios/) | Scannable case studies that state problem, role, process, decisions, outcomes → "At a glance", My part / Wider team |
| [web.dev, Web Vitals](https://web.dev/articles/vitals) | LCP / INP / CLS targets; lab vs field |
| [W3C, WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/) | Contrast, 320px reflow, focus, pause for moving content, reduced motion |

Expert judgment, not research: the exploded view, the count-up band and the
guide's questions. No hiring-outcome claim is made for any of them.
