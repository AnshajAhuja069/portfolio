/**
 * Community Servers case study: long-form content.
 *
 * Sources: Anshaj_Ahuja_Community_Servers_v2.pptx (slides, tables and
 * speaker notes, Nov 2026), the previous case study on this site and both
 * Dec 2026 resumes. Interview-specific material from the deck (company,
 * interviewer, date, closing slide, speaking notes) is deliberately left out.
 *
 * Evidence rules (see docs/redesign/content-map.md):
 * - 200K → 1.5M+ users and 50K+ downloads are platform context, always
 *   shown with their qualification.
 * - Audience models are working models, not research personas.
 * - Creation and product-picking screens were not captured; steps 1–2 of the
 *   creator journey are the intended journey, pending confirmation.
 * - Engineering items marked "intention" were design-level proposals in the
 *   deck with a confirmation note; they are not claimed as implemented.
 * - Discord is described fairly: the edge is integration, not chat features.
 */

const CS = "/images/work/community-servers";

export const csShots = {
  desktop: { src: `${CS}/desktop.webp`, width: 4625, height: 2411 },
  reply: { src: `${CS}/reply.webp`, width: 1080, height: 2304 },
  actions: { src: `${CS}/actions.webp`, width: 1080, height: 2304 },
  channels: { src: `${CS}/channels.webp`, width: 1018, height: 2172 },
  channelMenu: { src: `${CS}/channel-menu.webp`, width: 1080, height: 2304 },
  chatMedia: { src: `${CS}/chat-media.webp`, width: 951, height: 2205 },
  stock: { src: `${CS}/stock.webp`, width: 1080, height: 2304 },
  shop: { src: `${CS}/shop.webp`, width: 1894, height: 971 },
  hoverCard: { src: `${CS}/hover-card.webp`, width: 941, height: 884 },
  joinDesktop: { src: `${CS}/join-desktop.webp`, width: 1280, height: 800 },
  joinMobile: { src: `${CS}/join-mobile.webp`, width: 390, height: 844 },
  replyDesktop: { src: `${CS}/reply-desktop.webp`, width: 760, height: 116 },
};

export const communityServers = {
  glance: [
    {
      label: "Problem",
      text: "Players talked on Discord but came to Gamersberg for values, stock and trading, switching apps for every trade and losing context each time.",
    },
    {
      label: "My part",
      text: "Interaction and visual design, and the front end on web (React, Next.js) and React Native. Real-time chat and the backend services were built by the wider engineering team.",
    },
    {
      label: "What shipped",
      text: "A desktop community and mobile chat: channels grouped by intent, replies docked to the composer, swipe and long-press actions, more than 100 decoration items, a shop and profile hover cards.",
    },
    {
      label: "Evidence",
      text: "Shipped screens, reviews with product and engineering, and written performance audits. No formal research study and no measured feature results; both are named as next steps.",
    },
  ],

  context: {
    body: [
      "Gamersberg is a companion platform for Roblox games such as Blox Fruits: trading, item values, stock, private servers, a wiki and, with this project, communities. It runs on the web and Android.",
      "On Community Servers I owned the interaction and visual design and built the front end on web and React Native. Real-time chat and the backend services were built by the wider engineering team; I documented what each screen needed from them and agreed it with engineering.",
    ],
    figures: [
      { value: "200K → 1.5M+", label: "registered users" },
      { value: "50K+", label: "Android downloads" },
    ],
    figuresNote:
      "Gamersberg platform-wide, during my tenure (Mar 2025 to Oct 2026). Not Community Servers results, not monthly active users, and not caused by this work alone.",
  },

  problem: {
    lede: "Most players already lived on Discord. They came to Gamersberg for the tools, then went back to Discord to talk about what they found.",
    loop: [
      { place: "Discord", text: "Talk about a trade with friends and the community." },
      { place: "Gamersberg", text: "Log in and find the game." },
      { place: "Tool", text: "Check values, stock or a trade listing." },
      { place: "Discord", text: "Go back to talk about it. Repeat for every trade." },
    ],
    impact: [
      { who: "Players", text: "Attention split across two apps; context lost at every switch." },
      { who: "Creators", text: "Their audience on a general-purpose platform, with nothing tailored to their game." },
      { who: "Gamersberg", text: "Users’ attention and identity living on someone else’s platform." },
    ],
    impactNote: "The impact on each group is how the team framed the problem, not a measured finding.",
    audiences: [
      {
        name: "The creator",
        lead: true,
        who: "Brings an audience from another platform through a planned creator outreach program.",
        needs: "A server of their own, a choice of Gamersberg products, a shop and identity.",
      },
      {
        name: "The community member",
        who: "Comes from Discord and knows how it works. Chats, trades and wants to show off.",
        needs: "A familiar layout, and replies that keep their context.",
      },
      {
        name: "The Gamersberg regular",
        who: "Already uses values, stock and trading, often on a phone.",
        needs: "Tools inside the server, and actions within thumb’s reach.",
      },
    ],
    audiencesNote:
      "Working audience models drawn from the product context and the creator outreach plan. They were not validated by a research study.",
  },

  decision: {
    lede: "The obvious alternative was a Discord bot. The reasoning for building our own space was:",
    reasons: [
      { title: "Control", text: "We own the experience and the roadmap; Discord’s layout and limits aren’t ours to change." },
      { title: "Product embedding", text: "Tools become real channels with their full interface, rather than bot embeds and links out." },
      { title: "Data and identity", text: "One Gamersberg account, so trades, ratings and decorations stay on the player’s profile." },
      { title: "Monetisation", text: "Shops, gems and decorations run on Gamersberg’s own platform." },
    ],
    costs: [
      "Discord’s network effect: people have to choose to come over.",
      "A mature chat stack we would not have, and the ongoing cost of maintaining our own chat.",
      "Switching costs for every member, which is why we kept a Discord-familiar layout.",
    ],
    fairness:
      "Discord does chat very well, replies and reactions included. The bet was integration with the game and the creator, not a better chat engine.",
    compare: {
      caption: "How the team framed the difference. It compares positioning, not chat features.",
      rows: [
        { aspect: "Built for", discord: "Everyone: a general-purpose chat platform", ours: "Game communities and the creators who run them" },
        { aspect: "Game tools", discord: "Bots, embeds and links out", ours: "Native channels: trading, stock, private servers, wiki" },
        { aspect: "Customisation", discord: "Channels, roles, bots", ours: "The same idea, plus which Gamersberg products appear" },
        { aspect: "Identity", discord: "A platform-wide profile", ours: "A Gamersberg profile with trade stats, ratings and decorations" },
        { aspect: "Layout", discord: "Servers · channels · chat · members", ours: "The same, on purpose, so there’s nothing to relearn" },
        { aspect: "Expression", discord: "Platform-wide subscription perks", ours: "A game-specific decoration shop, paid in gems" },
      ],
    },
  },

  journey: {
    lede: "The creator journey we designed for runs from outreach to a running community.",
    steps: [
      { n: 1, title: "Create a server", text: "A creator arrives through outreach and uses their existing Gamersberg account.", evidence: "pending" as const },
      { n: 2, title: "Pick products", text: "Choose which Gamersberg tools appear: trading, stock, values, wiki.", evidence: "pending" as const },
      { n: 3, title: "Invite the community", text: "Share the server; members join from a public card with their Gamersberg account.", evidence: "shipped" as const },
      { n: 4, title: "Run it", text: "Channel groups, announcements, giveaways and the shop.", evidence: "shipped" as const },
    ],
    note: "Steps 3 and 4 are shown below as shipped screens. Steps 1 and 2 happen behind a login and weren’t captured; whether creation and product selection were self-service or set up by Gamersberg is still to be confirmed, so they are shown as the intended journey only.",
  },

  ia: {
    lede: "A newcomer from Discord should recognise the space in seconds: server rail, channels, conversation and members, in the familiar places.",
    groups: [
      { name: "Important", intent: "Read this", examples: "announcements, sneak-peak, game-updates, giveaways" },
      { name: "Products", intent: "Do something", examples: "trading, stock, private-servers, wiki" },
      { name: "General", intent: "Chat", examples: "general-chat" },
    ],
    groupsWhy: "Grouping channels by what you go there to do stops the tools getting buried in chatter.",
  },

  messaging: {
    lede: "Trade chat moves fast. The decisions here are about keeping your place and acting without a trip into menus.",
    tradeoff: {
      chose: "Reply and edit share one slot above the composer",
      cost: "You can’t reply while editing a message",
      why: "One predictable composer with a single cancel",
    },
  },

  identity: {
    lede: "Identity gives players a reason to stay, and puts reputation where trades happen.",
  },

  platforms: {
    lede: "Web and mobile were designed separately, each for its own context, on one set of theme tokens.",
    rows: [
      { aspect: "Panels", web: "Servers, channels, chat and members all visible", mobile: "One panel at a time; channels and members slide in", shown: true },
      { aspect: "Message actions", web: "Pointer and menus", mobile: "Swipe to reply; long-press bottom sheet", shown: false },
      { aspect: "Profiles", web: "Hover card from the member list", mobile: "View Profile from the action sheet", shown: true },
      { aspect: "Channel controls", web: "Channel list always on screen", mobile: "Long-press menus; pins stored ‘On this phone’", shown: true },
      { aspect: "Shared", web: "Theme tokens, typography and patterns", mobile: "The same tokens, built in React Native", shown: true },
    ],
    rowsNote: "As designed. Rows marked ‘not pictured’ have no screen in this case study.",
  },

  engineering: {
    confirmed: [
      {
        title: "Documented the contract",
        text: "I documented the API endpoints and data each screen needed (search, content history, read state) and agreed them with engineering.",
      },
      {
        title: "Built around it",
        text: "Unread markers and jump-to-latest were built against that contract; message and composer states, gestures and channel controls in the front end on web and React Native.",
      },
      {
        title: "One foundation",
        text: "Shared theme tokens and typography keep web and React Native consistent.",
      },
      {
        title: "No new login",
        text: "Communities reuse the existing Gamersberg account: the join card asks members to sign in with it.",
      },
    ],
    intentions: [
      { design: "One server config lists the enabled products", instead: "Each product widget calling its own API", why: "Fewer calls on open; one source of truth" },
      { design: "Paginated messages, lazy channel lists", instead: "Fetching full history up front", why: "Smaller first load; history on demand" },
      { design: "Cached profile hover cards", instead: "Re-fetching a profile on every hover", why: "Repeat views cost nothing" },
      { design: "Optimistic reactions and replies", instead: "Waiting for the server round trip", why: "Feels instant; roll back on failure" },
      { design: "Unread counts batched per server", instead: "Polling each channel", why: "One request covers the rail and badges" },
      { design: "Fewer panels at once on mobile", instead: "Loading every panel together", why: "Fewer concurrent requests on weak networks" },
    ],
    intentionsNote:
      "Design-level intentions I proposed to engineering. I can’t confirm each one was implemented as described, and there are no measured request counts or latency figures, so none are claimed.",
  },

  evidence: {
    have: [
      "Shipped screens: the desktop community, mobile chat and the public join card.",
      "Flows reviewed with the product and engineering team.",
      "Lighthouse and performance audits on web interfaces, written up for engineering.",
    ],
    missing: [
      "A formal research study or usability sessions.",
      "Measured adoption, conversion or retention for Community Servers.",
    ],
    signals: [
      { goal: "Give creators a home they control", signal: "Creators start a community and shape it for their audience" },
      { goal: "Put tools where the talk is", signal: "Stock and trading are reachable without leaving the server" },
      { goal: "Nothing to relearn for Discord users", signal: "A newcomer finds channels, chat and members without help" },
      { goal: "Make identity worth investing in", signal: "Decorations are bought and equipped, and show up in chat" },
    ],
    signalsNote: "Qualitative signals we designed for. They are goals, not reported results.",
    tradeoffs: [
      { chose: "A Discord-familiar layout", cost: "Less visual novelty", why: "No relearning for incoming users" },
      { chose: "Pins stored on the device", cost: "No sync across devices", why: "Shipped honestly; sync waits for evidence" },
      { chose: "Reply and edit share one slot", cost: "Can’t reply while editing", why: "A predictable composer with one cancel" },
      { chose: "Our own space, not a Discord bot", cost: "No network effect; we maintain chat", why: "Control, embedding, identity, monetisation" },
    ],
    next: [
      { text: "Reliability while the feed moves: replying, jumping back and a predictable composer.", proposed: false },
      { text: "Reaction defaults and synced pins, once there is evidence they are needed.", proposed: false },
      { text: "Instrument server creation, products enabled, tool opens from a server, replies and reactions.", proposed: true },
      { text: "Usability sessions with creators and traders on mobile.", proposed: true },
    ],
  },
};
