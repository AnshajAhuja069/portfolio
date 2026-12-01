# Checkpoint — redesign (branch `redesign/product-designer`)

Short state record so the work can resume in another session.

## Decisions from Anshaj (1 Dec 2026)
- Keep the new case-study structure.
- Keep the original colours (teal/blue accent), the hero, the interactive face mascot and the guide.
- Make the homepage feel modern with 3D, scroll-driven motion, motion graphics and Easter eggs; the guide asks a question in every section.

## Done
- Positioning moved to Product & UI/UX Designer (title, meta, OG card, JSON-LD, hero roles, intro, contact).
- Original palette, fonts, hero, mascot, guide, nav, contact and resume journey restored from `main`.
- Homepage: Selected work (wider team line, design-led tapes) → **3D exploded view of Community Servers** → **count-up scale band with qualification** → How I work with **3D flip cards** → Contact.
- Easter eggs: Konami code / typing "peak" brings Peak; console note; existing mascot eggs kept.
- Guide: a question per section on home and every case-study section; 7-step tour.
- Case studies: new structure (glance, on-page nav, zoomable annotated screens, ownership, outcome); Community Servers rebuilt as 10 sections from the deck with evidence boundaries.
- UI/UX resume PDF is the download (same path); resume content realigned.
- Lint, typecheck, build pass; 87 Playwright tests pass.

## Waiting on Anshaj
See "Pending confirmation" in `content-map.md`, and approval to deploy.

## Not done / next
- Real-device checks (iPhone Safari, Android Chrome) and a screen-reader pass.
- Field Core Web Vitals (no real-user data exists for this site).
