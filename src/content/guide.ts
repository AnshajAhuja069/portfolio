/**
 * Everything Mini Anshaj (the corner guide) says. Edit copy here; the guide
 * components only read it. Keep lines short, playful and useful, and keep
 * them free of dashes (house style). Section lines end in a question: the
 * guide asks one per section.
 */
import type { MascotAction } from "@/components/mascot/Mascot";

export const guide = {
  welcome: {
    first: "Hi, I'm Anshaj. The drawn version, so I never miss a deadline. Want the quick tour?",
    tour: "Show me around",
    explore: "I'll explore",
    /** Shown on later visits; {last} becomes a link to the last case study viewed. */
    back: "Back again? Pick up where you left off:",
    backPlain: "Back again? Good taste. Tap me if you need anything.",
  },

  /** Every click plays the next one of these, never the same twice in a row. */
  reactions: ["wave", "wink", "nod", "blush", "lookAround", "surprised", "think"] as MascotAction[],

  /** Said when the visitor keeps clicking (count → line). 10 also spins him dizzy. */
  clicks: {
    3: "That tickles.",
    6: "Okay, you found my hobby.",
    10: "Iceberg ahead!",
    15: "You've unlocked: absolutely nothing. Still fun though?",
  } as Record<number, string>,

  /** The big hero mascot: a nudge after a moment, and lines for clicks. */
  hero: {
    onView: "Psst. Scroll down, I'll tag along in the corner. Ready?",
    clicks: [
      "Hi! Yes, I'm clickable. Everything here is.",
      "I scope it, design it, then build it. All three versions of me.",
      "Keep scrolling, the good stuff is right below.",
      "Careful, I'm load bearing for this headline.",
    ],
  },

  /** The contact mascot: where the corner guide hands over. */
  contact: {
    onView: "Okay, handing you over to the real me. He replies fast. Shall we?",
    clicks: [
      "Email works. Phone works. Waving also works.",
      "The real me is even nicer, apparently.",
      "Go on, say hi. I'll wait right here.",
    ],
    /** When the footer comes into view. */
    end: "That's the bottom. Thanks for scrolling all the way.",
  },

  /** Hidden guide: the sleeping tab, and what he says when woken. */
  sleeping: "Bring back the guide",
  woken: "I'm back. Did you miss me?",

  idle: "Still there? Want me to skip you to the good part?",
  pageEnd: "That's everything. Want the real me? One email away.",

  /** Section bubbles, keyed by the anchor they appear at. Each one asks. */
  sections: {
    work: "Four shipped projects. Want to start with the one I'm proudest of?",
    explore: "Off duty, still designing. Fancy a walk through five homes?",
    anatomy: "Ever wondered what a chat app looks like taken apart? Keep scrolling.",
    approach: "Product, design or code: which one are you hiring for?",
    contact: "This is where I hand you over to the real me. Ready to say hi?",
    project: {
      "community-servers": "I drew 100+ of the decorations in this one. Can you spot them?",
      "cms-dashboard": "This tool runs the whole platform. Ever wondered where game pages come from?",
      "brand-identity": "Fun fact: Peak and I share a designer. Can you tell?",
      "trading-platform": "Rebuilt from zero. Can you tell an offer from a request at a glance?",
    } as Record<string, string>,

    /** Case studies: the 30-second box. */
    glance: "Short on time? This box is the whole story in four lines. Enough?",
    /** Case studies, by section id (`#<id>-title`). */
    caseSections: {
      overview: "Want the short version of who did what? It's right here.",
      problem: "What was actually broken? This bit says it plainly.",
      decisions: "Which of these calls would you have argued with?",
      product: "More screens, fewer words. Want to zoom in? Tap any screen.",
      build: "Curious how it went from Figma to code?",
      ownership: "Who built what? Every part says, honestly.",
      outcome: "Almost done. Want to see the next one?",
    } as Record<string, string>,
    /** Per-project lines that replace the defaults above. */
    caseOverrides: {
      "community-servers": {
        context: "Quick one: who built the chat, and who designed it? Spelled out here.",
        problem: "Ever switched apps in the middle of a trade? Try the toggle.",
        decision: "Why not just a Discord bot? Fair question, right?",
        journey: "Notice the dashed steps? Those weren't captured, so I say so.",
        ia: "Can you find the trading channel in under a second?",
        messaging: "Try the reply demo down here. Swipe it, it's real code.",
        identity: "Which decoration would you equip first?",
        platforms: "Same product, two layouts. Which one is on your screen?",
        engineering: "Design that saves API calls. Want the details? Open the list.",
        evidence: "What would you test next? I listed mine.",
      },
      "brand-identity": { product: "Meet Peak, my favourite colleague. Say hi?" },
      "material-stories": { product: "Five homes, every one of them on your phone too. Pick one?" },
    } as Record<string, Record<string, string>>,
  },

  card: {
    homeTitle: "Where to?",
    homeIntro: "I know every corner of this site. Pick a door.",
    caseTitle: "The TL;DR",
    resumeTitle: "The paper version",
    resumeIntro: "Same story, printer friendly.",
    resume: "Grab my resume",
    sayHi: "Say hi",
    tour: "Show me around",
    hide: "Hide me",
    decisions: "Skip to key decisions",
    live: "See it live",
    next: "Next case study",
    allWork: "All work",
    download: "Download PDF",
    seeWork: "See the work",
  },

  /** Homepage tour: each step scrolls to its target and says its line. */
  tour: [
    { target: "#hero-title", line: "The short version: I frame the problem, design the experience and build the front end." },
    { target: "#work [aria-label='Jump to a case study']", line: "Four case studies. Start anywhere, they're all real, shipped work." },
    { target: "#project-community-servers", line: "Each one says what I owned, what the team built, the calls I made and what shipped." },
    {
      target: "#project-community-servers",
      line: "Scale check: the platform grew from 200K to 1.5M+ registered users while I was there. Platform wide, not one feature.",
    },
    { target: "#anatomy-title", line: "And this is a real screen, taken apart layer by layer." },
    { target: "#approach-title", line: "How I work: scope it, design it, build it, then check it ships." },
    { target: "#contact", line: "And this is the real me. Email, phone, the lot." },
  ],

  footerBringBack: "Bring back the guide",
};
