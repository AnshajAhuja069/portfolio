# Content map — Dec 2026 redesign

Private authoring record, not published. Supersedes `docs/content-status.md`
where they disagree.

## Sources

| Code | Source |
| --- | --- |
| **UX** | `anshaj_ahuja.pdf` — UI/UX-focused one-page resume (Dec 2026). **Now the public download** at `public/resume/Anshaj_Ahuja.pdf`. |
| **PR** | `anshaj_ahuja__.pdf` — product-focused one-page resume (Dec 2026). Used for ownership and delivery wording. |
| **DK** | `Anshaj_Ahuja_Community_Servers_v2.pptx` — 18 slides, tables and speaker notes. |
| **OLD** | The previous site (`main` at bc0ba3f) and `docs/content-status.md`. |
| **BR** | The redesign brief (`Anshaj_Ahuja_Portfolio_Claude_Master_Prompt.md`). |

### Why the UI/UX resume is the default download
The brief targets Product Designer and UI/UX Designer roles. **UX** leads with
interaction design and design systems, so it matches the new positioning.
**PR** was used to inform ownership wording on the site (e.g. "designed and
built", "co-built the front end and specified module APIs"). The file was
copied unchanged (text stays selectable). The public path did not change.

## Facts and where they live

| Fact | Value on site | Source | Where |
| --- | --- | --- | --- |
| Name | Anshaj Ahuja | UX, PR | everywhere |
| Positioning | Product & UI/UX Designer | BR, UX header | nav, hero, meta, OG, JSON-LD |
| Location | Alwar, Rajasthan, India · open to relocation | UX, PR | hero kicker, contact, resume, footer |
| Email / phone | anshajahujaa@gmail.com · +91 89051 30393 | UX, PR | hero, contact, resume, footer |
| LinkedIn / GitHub | linkedin.com/in/anshaj-ahuja-b528a11b6 · github.com/Anshajgamersberg | UX, PR, OLD | contact, footer |
| Chief Product Officer, Gamersberg | **Jul 2025 to Oct 2026** | OLD; UX/PR "promoted from UI Engineer (Mar–Jul 2025)" | home experience, resume |
| UI Engineer, Gamersberg | **Mar 2025 to Jul 2025** | OLD, UX, PR | home experience, resume |
| Associate UI/UX Designer, Benepik (Gurugram) | Aug 2024 to Mar 2025 | UX, PR | home, resume |
| UI/UX Graphic Designer Intern, Jai Kisan (Bengaluru) | Feb 2024 to Apr 2024 | UX, PR | home, resume |
| BCA, Christ University (Bengaluru) | 2021 to 2024, CGPA 8.54/10 | UX, PR | home, resume |
| 200K → 1.5M+ registered users; 50K+ Android downloads | Platform context **with its qualification beside it every time** | UX, PR, DK slide 2 notes | home experience, CS context, resume |
| SQL/PostgreSQL, GCP deployments, CI/CD | "Working knowledge, alongside the backend engineers" | OLD (confirmed in chat earlier) | resume skills only |

### Contradictions found

| Topic | What the sources say | Resolution on the site |
| --- | --- | --- |
| CPO start date | DK slide 2: "As CPO at Gamersberg (Mar 2025 – Oct 2026)". UX/PR: role header "Mar 2025 – Oct 2026" with "Promoted from UI Engineer (Mar 2025 – Jul 2025)". OLD: UI Engineer Mar–Jul 2025, CPO Jul 2025–Oct 2026. | The resumes' header spans the whole employment and agrees with the split. Kept OLD's split. The deck wording is the outlier and is not used. **Confirm** the promotion month (July 2025). |
| "3 platforms" | OLD counted a forthcoming Windows app. | Removed. Site says web and Android only. |
| Years of experience | DK: "almost 3 years". | Not stated anywhere; verified dates add up to roughly 2 years 7 months of roles. |
| Skills list | UX lists user research, usability testing, personas, journey mapping. DK says no formal research study on Community Servers. | Resume page shows a condensed skills list without those four, with the note that it is not a per-project checklist. **Decide** whether to show them. |

## Content moves (old → new)

| Old location | New location | Edit |
| --- | --- | --- |
| Hero "Thoughtfully designed. Carefully built." + role cycler (Product Engineer, UX Engineer, Product Designer) | Same hero (kept at Anshaj's request); cycler now Product Designer, UI/UX Designer, UX Engineer; intro leads with product and UI/UX design | Positioning lives in the title, meta, eyebrow, intro and roles. |
| Hero intro (CPO; React/Next/RN) | Hero intro | Leads with product/UI/UX design; keeps CPO and front-end. |
| Work intro ("200K to 1.5M…") | Work intro with "platform-wide, not the result of any one feature" + new scale band with the full qualification | Qualification beside every use. |
| Gallery (4) + "Explore more" | Same gallery and Explore strip | Each card adds **Wider team** beside My contribution; tapes reworded to design-led terms. |
| How I work (3 pillars + data line + roles) | Same, with 3D flip motion | Data/cloud line replaced by a tools line; SQL/GCP/CI/CD stay on /resume as working knowledge. |
| — | Homepage 3D exploded view of Community Servers | New; every region and claim comes from the shipped screen. |
| — | Homepage scale band | New; count-up figures with the qualification beside them. |
| Contact | Contact | Same links and heading; lead reframed for design hiring. |
| CS case study (template) | Custom long-form page, 10 sections | See below. |
| CS impact row (1.5M / 50K+ / 3 platforms) | CS §1 context box with qualification | "3 platforms" removed. |
| Resume journey map (GSAP, mascots) | Same journey map | Highlights and skills realigned with UX/PR; links to case studies kept. |
| Mini Anshaj guide, talking mascots | Kept; a question per section, 7-step tour | Lines in `src/content/guide.ts`. |

## Community Servers: claim-by-claim

| Claim | Status | Source |
| --- | --- | --- |
| Discord → Gamersberg → tool → Discord loop | Product context, as the team framed it | DK 3 |
| Impact on players/creators/Gamersberg | Labelled "how the team framed it, not measured" | DK 3 |
| Creator / member / regular | **Working audience models**, not research personas (stated on page) | DK 4 + notes |
| Build vs bot reasoning; costs | "The reasoning was"; costs listed | DK 6 + notes |
| Discord comparison | Positioning only; mobile-actions row dropped so nothing implies Discord lacks swipe-to-reply | DK 7, BR |
| Creator journey steps 1–2 | **Intended, not captured; pending confirmation** | DK 8 notes ("CONFIRM") |
| Steps 3–4 | Shipped: join card (desktop + mobile), running server | DK 8 images |
| Channel groups by intent, unread, jump to latest, "On this phone" | Shipped | DK 10, OLD |
| Docked reply, edit shares slot, swipe, long-press six reactions | Shipped | DK 11, OLD |
| 100+ decorations, shop, hover cards | Created by Anshaj | DK 13 notes, UX, PR |
| Products chosen per server | Described as the design; configuration **pending confirmation** | DK 12 notes |
| Web vs mobile table | As designed; "message actions" row marked not pictured | DK 14 notes |
| API docs per screen; unread/jump built on that contract; shared tokens; existing Gamersberg login | Confirmed (OLD + join card screenshot) | OLD, DK 8 image |
| Config payload, pagination, caching, optimistic UI, batching, fewer panels | **Design intentions**, not claimed implemented; no numbers | DK 15 notes ("CONFIRM") |
| Lighthouse audits written up | Confirmed | OLD, DK 16 |
| Research study, measured outcomes | Explicitly "we don't have" | DK 5, 16 |

Removed from the deck: Battery Smart, interviewer name, date, speaking
instructions, slide 18.

New images extracted from the deck (WebP, quality 90, no edits to content):
`join-desktop.webp`, `join-mobile.webp`, `reply-desktop.webp` (cropped to the
reply reference; public usernames in a public community, consistent with the
screenshots already published).

## Pending confirmation (blocks only the named claim)

1. **Promotion month**: CPO from July 2025? (site keeps Jul 2025).
2. **Creator journey 1–2**: could creators self-serve server creation and product picking, or did Gamersberg configure them? (site: "intended, not captured").
3. **Engineering intentions**: which of the six were implemented? (site: "design intentions", none claimed).
4. **Web vs mobile rows**: how desktop message actions worked (site: "not pictured").
5. **Peak renders**: `docs/content-status.md` (29 Sep) records that some Peak renders were refreshed with AI assistance from the original reference. Add a public note on the brand page or not? Not added.
6. **Skills**: show user research / usability testing / personas from the UI/UX resume? Not shown.
