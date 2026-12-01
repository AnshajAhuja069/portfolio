/**
 * Resume content for the /resume journey page and the homepage roles.
 *
 * Sources (Dec 2026): the UI/UX-focused resume (anshaj_ahuja.pdf, now the
 * public download at public/resume/Anshaj_Ahuja.pdf) and the product-focused
 * resume (anshaj_ahuja__.pdf), plus facts confirmed earlier: the Mar to Jul
 * 2025 title is "UI Engineer"; the CPO role ran Jul 2025 to Oct 2026; SQL,
 * GCP and CI/CD are working knowledge gained alongside the backend engineers.
 * Both PDFs show "Chief Product Officer, Mar 2025 to Oct 2026, promoted from
 * UI Engineer (Mar to Jul 2025)": the header spans the whole employment.
 *
 * Keep the downloadable PDF in step with this file.
 */

export type JourneyStop = {
  id: string;
  /** Big outlined label on the map (keep it short, e.g. "Feb ’24"). */
  year: string;
  /** Full date range. */
  period: string;
  kind: "education" | "work";
  title: string;
  org: string;
  place?: string;
  current?: boolean;
  highlights: string[];
  tags: string[];
  links?: { label: string; href: string }[];
};

export const resume = {
  heading: "The journey so far.",
  summary:
    "Product and UI/UX designer, most recently Chief Product Officer at Gamersberg (promoted from UI Engineer). I work across user flows, information architecture, interaction and visual design, and design systems, and I build the front end in React, Next.js and React Native with engineering.",

  journey: [
    {
      id: "bca",
      year: "2021",
      period: "2021 to 2024",
      kind: "education",
      title: "Bachelor of Computer Applications (BCA)",
      org: "Christ University",
      place: "Bengaluru",
      highlights: ["CGPA 8.54/10."],
      tags: ["Computer applications"],
    },
    {
      id: "jai-kisan",
      year: "Feb ’24",
      period: "Feb 2024 to Apr 2024",
      kind: "work",
      title: "UI/UX Graphic Designer Intern",
      org: "Jai Kisan",
      place: "Bengaluru",
      highlights: [
        "Created fintech UI mockups and visual assets with consistent typography, colour and composition, following the brand guidelines.",
      ],
      tags: ["Fintech UI", "Visual assets", "Brand guidelines"],
    },
    {
      id: "benepik",
      year: "Aug ’24",
      period: "Aug 2024 to Mar 2025",
      kind: "work",
      title: "Associate UI/UX Designer",
      org: "Benepik Technologies",
      place: "Gurugram",
      highlights: [
        "Redesigned legacy enterprise interfaces with clearer task flows, navigation, visual hierarchy, responsive layouts and shared components, and refined implementation details with developers.",
        "Designed the Hero FinCorp festive spin-wheel rewards experience, with brand-aligned visuals and clear interaction and feedback states.",
      ],
      tags: ["Enterprise UX", "Task flows", "Interaction states"],
    },
    {
      id: "gb-ui",
      year: "Mar ’25",
      period: "Mar 2025 to Jul 2025",
      kind: "work",
      title: "UI Engineer",
      org: "Gamersberg",
      place: "Remote",
      highlights: [
        "Redesigned dense trading screens into scannable offers, requests, values and trust signals, and rebuilt the web interface around reusable React and Next.js components.",
        "Carried the same hierarchy into the calculator and adapted the flows into the mobile app’s first interface.",
      ],
      tags: ["Trading UX", "Reusable components", "Mobile app"],
      links: [{ label: "Trading platform", href: "/work/trading-platform" }],
    },
    {
      id: "gb-cpo",
      year: "Jul ’25",
      period: "Jul 2025 to Oct 2026",
      kind: "work",
      title: "Chief Product Officer",
      org: "Gamersberg",
      place: "Remote",
      highlights: [
        "Owned UX direction and feature scoping across community, trading, identity and rewards with leadership and engineering, translating requirements into user flows, detailed UI designs and implementation specifications.",
        "Built a design system of reusable components, design tokens and standards, unifying typography, navigation and interaction states across game hubs, communities, profiles and CMS screens.",
        "Community Servers: reorganised server and channel hierarchies and designed contextual replies, unread states and gesture-driven message actions; built the front end on web and React Native.",
        "Designed an identity layer of more than 100 decoration items, shop previews and member hover cards, keeping equipped items consistent across the shop and the community.",
        "CMS: planned the scope with leadership, structured the dashboard around games first, co-built the front end and specified the module APIs.",
        "Created Gamersberg’s iceberg-led identity: the logo and the Peak mascot, with its character poses and direction for app-store visuals.",
        "Partnered with engineering on feasibility, edge cases and design QA, and ran Lighthouse and performance audits with written findings. During my tenure the platform grew from about 200K to 1.5M+ registered users and the Android app passed 50K downloads (platform-wide, not one feature).",
      ],
      tags: ["UX direction", "Design systems", "Interaction design", "Front end", "Brand"],
      links: [
        { label: "Community Servers", href: "/work/community-servers" },
        { label: "CMS", href: "/work/cms-dashboard" },
        { label: "Brand identity", href: "/work/brand-identity" },
      ],
    },
  ] satisfies JourneyStop[],

  /** Skills from the UI/UX resume, condensed. Not a per-project checklist. */
  skills: [
    {
      group: "Interaction & UI",
      items: ["Interaction design", "Wireframing", "High-fidelity UI", "Visual hierarchy", "Micro-interactions", "Gesture interactions", "Data-dense UI"],
    },
    {
      group: "Product & UX",
      items: ["Product thinking", "Feature scoping", "Requirements", "User and task flows", "Information architecture", "Heuristic evaluation", "Usability reviews"],
    },
    {
      group: "Design systems",
      items: ["Component libraries", "Design tokens", "Style guides", "Brand guidelines", "Accessibility (WCAG)"],
    },
    {
      group: "Tools",
      items: ["Figma (Variants, Variables, Dev Mode)", "Prototyping", "FigJam", "Photoshop", "Illustrator", "AI-assisted prototyping"],
    },
    {
      group: "Front end & handoff",
      items: ["React", "Next.js", "React Native", "TypeScript", "HTML & CSS", "Tailwind CSS", "Design handoff", "Design QA"],
    },
    {
      group: "Working knowledge",
      note: "Alongside the backend engineers",
      items: ["SQL / PostgreSQL", "GCP deployments", "CI/CD"],
    },
  ] as { group: string; note?: string; items: string[] }[],
};
