/**
 * Site-wide personal content. Edit copy and links here; no component or
 * animation code needs to change. Where each fact comes from is tracked in
 * docs/redesign/content-map.md.
 */

export const profile = {
  name: "Anshaj Ahuja",
  firstName: "Anshaj",
  positioning: "Product & UI/UX Designer",
  /** Most recent title, shown beside the positioning (Open Graph card). */
  currentRole: "Formerly Chief Product Officer at Gamersberg",
  /** The hero eyebrow cycles through these, in order. The first is the lead role. */
  roles: ["Product Designer", "UI/UX Designer", "UX Engineer"],
  location: "Alwar, Rajasthan, India",
  /** Short form for tight spots (hero eyebrow, footer). */
  locationShort: "Alwar, India",
  relocation: "Open to relocation",
  email: "anshajahujaa@gmail.com",
  phone: { display: "+91 89051 30393", href: "tel:+918905130393" },

  links: {
    linkedin: "https://www.linkedin.com/in/anshaj-ahuja-b528a11b6/",
    github: "https://github.com/Anshajgamersberg",
  },

  /**
   * Public resume. Set to `null` to hide every resume link on the site.
   * The file lives in /public/resume/. Default download: the UI/UX-focused
   * resume (see docs/redesign/content-map.md).
   */
  resume: {
    href: "/resume/Anshaj_Ahuja.pdf",
    label: "Resume",
    file: "Anshaj_Ahuja_Resume.pdf",
    updated: "Dec 2026",
  } as { href: string; label: string; file: string; updated: string } | null,

  hero: {
    /** Each entry is one deliberate line of the headline. */
    lines: ["Thoughtfully", "designed.", "Carefully", "built."],
    intro:
      "I’m Anshaj, a product and UI/UX designer, most recently Chief Product Officer at Gamersberg. I frame the problem, design the flows, interaction details and design system, then build the front end with engineering so it ships the way it was designed.",
    cue: "See the work",
  },

  work: {
    title: "Selected work",
    intro:
      "Four projects from Gamersberg, each separating what I designed and built from what the wider team owned. Together, we grew the platform from about 200K to 1.5M+ registered users: platform-wide growth, not the result of any one feature.",
  },

  /** Platform context. Always shown with its qualification beside it. */
  platformContext: {
    figures: [
      { value: 200, to: 1.5, label: "registered users", display: "200K → 1.5M+" },
      { value: 50, label: "Android downloads", display: "50K+" },
    ],
    note: "Gamersberg platform-wide, Mar 2025 to Oct 2026, across the whole team’s work. Not the result of any single feature, and not monthly active users.",
  },

  contact: {
    heading: "Let’s connect.",
    lead: "Hiring a product or UI/UX designer? I’m happy to walk you through how any of this was scoped, designed and built.",
  },

  /** Homepage "How I work": three disciplines, one loop. */
  approach: {
    eyebrow: "How I work",
    title: "Product, design and code in one loop.",
    pillars: [
      {
        title: "Product",
        body: "I scope features with leadership and engineering, and write down the requirements, edge cases and backend dependencies before anything is built, then check release readiness across web and mobile.",
      },
      {
        title: "Design",
        body: "User flows, information architecture, interaction states and component systems in Figma, designed so the same patterns hold from desktop to phone.",
      },
      {
        title: "Engineering",
        body: "Front ends in React, Next.js, React Native and TypeScript: reusable components, responsive layouts and API integration with the backend team.",
      },
    ],
    /** One line under the pillars. */
    data: "Tools I reach for: Figma (Auto Layout, Variants, Variables, Dev Mode), FigJam, Photoshop and Illustrator, then React, Next.js and React Native to build it.",
  },

  meta: {
    /** Production origin, used for canonical URLs, Open Graph and the sitemap. */
    siteUrl: "https://portfolioanshaj.vercel.app",
    title: "Anshaj Ahuja · Product & UI/UX Designer",
    description:
      "Product and UI/UX designer, most recently Chief Product Officer at Gamersberg. I design product flows, interaction details and design systems, and build the front end in React, Next.js and React Native.",
  },
};

export type Profile = typeof profile;
