import type { Project } from "@/content/projects";
import { communityServers as c, csShots } from "@/content/community-servers";
import { CaseHeader, Fig, Glance, NextProject, Ownership, Qualifier, Section, Toc, type TocItem } from "./parts";
import { Shot } from "./Shot";
import { LoopDiagram } from "./LoopDiagram";
import { ReplyComposerDemo } from "./demos/ReplyComposerDemo";
import s from "./Case.module.css";
import x from "./CommunityServers.module.css";

const PHONE = "(max-width: 759px) 70vw, 300px";
const WIDE = "(max-width: 1099px) 92vw, 900px";

const TOC: TocItem[] = [
  { id: "context", label: "Context & my role" },
  { id: "problem", label: "Problem & audiences" },
  { id: "decision", label: "Build, not a bot" },
  { id: "journey", label: "Creator journey" },
  { id: "ia", label: "Information architecture" },
  { id: "messaging", label: "Messaging decisions" },
  { id: "identity", label: "Identity & native tools" },
  { id: "platforms", label: "Web and mobile" },
  { id: "engineering", label: "Engineering collaboration" },
  { id: "evidence", label: "Evidence, trade-offs, next" },
];

/** Community Servers: the long-form product story (see content/community-servers.ts). */
export function CommunityServersCase({ project, index }: { project: Project; index: number }) {
  return (
    <article aria-labelledby="case-title" data-surface="paper">
      <CaseHeader project={project} index={index} />
      <Glance items={c.glance} />

      <div className={`container-case ${s.cover}`}>
        <Fig
          n="01"
          caption={
            <>
              The shipped desktop community for Blox Fruits. <b>1</b> Server rail, <b>2</b> channels grouped by intent,{" "}
              <b>3</b> a reply that shows what it answers, <b>4</b> members with their decorated nameplates.
            </>
          }
        >
          <Shot
            image={csShots.desktop}
            alt="Gamersberg’s Blox Fruits community on desktop: a server rail, channel groups Important, Products and General, the general-chat conversation with a reply to zboy, and a member list with a decorated nameplate."
            frame="browser"
            url="gamersberg.com/community/blox-fruits"
            sizes="(max-width: 1280px) 94vw, 1280px"
            priority
            markup={[
              { n: 1, top: 27, left: 0.3, width: 2.6, height: 24.5 },
              { n: 2, top: 35, left: 3, width: 12, height: 52.5 },
              { n: 3, top: 30.6, left: 15.8, width: 22, height: 7.6 },
              { n: 4, top: 32, left: 84.2, width: 14.8, height: 6.6, pin: "tl" },
            ]}
          />
        </Fig>
      </div>

      <div className={`container-case ${s.layout}`}>
        <Toc items={TOC} />
        <div className={s.content}>
          {/* 1 · Context */}
          <Section id="context" n={1} label="Context & my role" title="A companion platform, and what I owned on it">
            {c.context.body.map((p) => (
              <p key={p} className={p === c.context.body[0] ? s.lede : undefined}>
                {p}
              </p>
            ))}
            <div className={x.figures}>
              <ul role="list" aria-label="Platform context">
                {c.context.figures.map((f) => (
                  <li key={f.label}>
                    <span className={x.figure}>{f.value}</span>
                    <span className="label">{f.label}</span>
                  </li>
                ))}
              </ul>
              <Qualifier>{c.context.figuresNote}</Qualifier>
            </div>
            <details className={s.more}>
              <summary>Full scope and status ({project.caseStudy.scope.length} items)</summary>
              <div className={s.moreBody}>
                <Ownership project={project} />
              </div>
            </details>
          </Section>

          {/* 2 · Problem */}
          <Section id="problem" n={2} label="Problem & audiences" title="Players talked on Discord and switched apps for every trade">
            <p className={s.lede}>{c.problem.lede}</p>
            <LoopDiagram steps={c.problem.loop} />
            <div>
              <h3 className={s.h4}>Who felt it</h3>
              <dl className={x.impact}>
                {c.problem.impact.map((i) => (
                  <div key={i.who}>
                    <dt>{i.who}</dt>
                    <dd>{i.text}</dd>
                  </div>
                ))}
              </dl>
              <Qualifier>{c.problem.impactNote}</Qualifier>
            </div>
            <div>
              <h3 className={s.h3}>Three audiences, one place</h3>
              <ul className={x.audiences} role="list">
                {c.problem.audiences.map((a) => (
                  <li key={a.name} className={a.lead ? x.lead : undefined}>
                    <p className={x.audName}>
                      {a.name}
                      {a.lead && <span className={x.leadTag}>Main audience</span>}
                    </p>
                    <p>{a.who}</p>
                    <p className={x.needs}>
                      <span className="label">Needs</span> {a.needs}
                    </p>
                  </li>
                ))}
              </ul>
              <Qualifier>{c.problem.audiencesNote}</Qualifier>
            </div>
          </Section>

          {/* 3 · Product decision */}
          <Section id="decision" n={3} label="Product decision" title="Why build our own space instead of a Discord bot">
            <p className={s.lede}>{c.decision.lede}</p>
            <ol className={x.reasons} role="list">
              {c.decision.reasons.map((r, i) => (
                <li key={r.title}>
                  <span className={`label ${x.reasonN}`}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className={s.h4}>{r.title}</h3>
                  <p>{r.text}</p>
                </li>
              ))}
            </ol>
            <div className={x.costs}>
              <h3 className={s.h4}>What it cost</h3>
              <ul className={s.bullets}>
                {c.decision.costs.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <p className={x.pull}>{c.decision.fairness}</p>
            <details className={s.more}>
              <summary>Discord and Community Servers, side by side</summary>
              <div className={s.moreBody}>
                <div className={x.tableWrap}>
                  <table className={x.table}>
                    <caption>{c.decision.compare.caption}</caption>
                    <thead>
                      <tr>
                        <th scope="col">
                          <span className="sr-only">Aspect</span>
                        </th>
                        <th scope="col">Discord</th>
                        <th scope="col">Community Servers</th>
                      </tr>
                    </thead>
                    <tbody>
                      {c.decision.compare.rows.map((r) => (
                        <tr key={r.aspect}>
                          <th scope="row">{r.aspect}</th>
                          <td>{r.discord}</td>
                          <td>{r.ours}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </details>
          </Section>

          {/* 4 · Creator journey */}
          <Section id="journey" n={4} label="Creator journey" title="From outreach to a running community">
            <p className={s.lede}>{c.journey.lede}</p>
            <ol className={x.journey} role="list">
              {c.journey.steps.map((st) => (
                <li key={st.n} data-evidence={st.evidence}>
                  <span className={x.stepN} aria-hidden="true">
                    {st.n}
                  </span>
                  <h3 className={s.h4}>{st.title}</h3>
                  <p>{st.text}</p>
                  <span className={x.evidenceTag}>
                    {st.evidence === "shipped" ? "Shipped, pictured below" : "Intended · not captured"}
                  </span>
                </li>
              ))}
            </ol>
            <Qualifier>{c.journey.note}</Qualifier>
            <div className={x.pair}>
              <Fig n="02" caption="Step 3 on desktop: the public join card. Joining asks for an existing Gamersberg account, so there is no separate community login.">
                <Shot
                  image={csShots.joinDesktop}
                  alt="The Blox Fruits community join card on desktop: banner art, 25.3k members, a description and a ‘Sign in to join’ button with the note ‘You need a Gamersberg account to join this server’."
                  frame="browser"
                  url="gamersberg.com/community/blox-fruits"
                  sizes={WIDE}
                />
              </Fig>
              <Fig n="03" caption="The same card on a phone.">
                <Shot
                  image={csShots.joinMobile}
                  alt="The Blox Fruits join card on a phone, with the ‘Sign in to join’ button."
                  frame="phone"
                  sizes={PHONE}
                  maxWidth="260px"
                />
              </Fig>
            </div>
          </Section>

          {/* 5 · Information architecture */}
          <Section id="ia" n={5} label="Information architecture" title="Familiar first, then channels grouped by what you came to do">
            <p className={s.lede}>{c.ia.lede}</p>
            <div className={x.withPhone}>
              <div className={x.stack}>
                <ul className={x.groups} role="list">
                  {c.ia.groups.map((g, i) => (
                    <li key={g.name}>
                      <span className={x.pinN} aria-hidden="true">
                        {i + 1}
                      </span>
                      <div>
                        <p className={x.groupName}>
                          {g.name} <span className={x.intent}>“{g.intent}”</span>
                        </p>
                        <p className="label">{g.examples}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <p>{c.ia.groupsWhy}</p>
                <div>
                  <h3 className={s.h4}>Finding your place again</h3>
                  <p className={s.muted}>
                    Unread markers show where new activity is (see the dot on <em>suggestions</em>), and a jump-to-latest
                    control returns you to the newest messages after scrolling back through history.
                  </p>
                </div>
                <div>
                  <h3 className={s.h4}>Controls where they apply</h3>
                  <p className={s.muted}>
                    Long-press a channel to pin it to the top, mute it or change notifications. The pin is labelled{" "}
                    <b>“On this phone”</b> because it is stored on the device; the interface doesn’t promise a sync that
                    wasn’t built.
                  </p>
                </div>
              </div>
              <div className={x.phones}>
                <Fig n="04" caption="Channel groups on mobile, with an unread marker on suggestions.">
                  <Shot
                    image={csShots.channels}
                    alt="Blox Fruits server navigation on mobile with Important, Products and General channel groups and an unread dot on the suggestions channel."
                    frame="phone"
                    sizes={PHONE}
                    maxWidth="280px"
                    markup={[
                      { n: 1, top: 21, left: 18, width: 79.5, height: 28, pin: "tl" },
                      { n: 2, top: 50.5, left: 18, width: 79.5, height: 22, pin: "tl" },
                      { n: 3, top: 75, left: 18, width: 79.5, height: 7, pin: "tl" },
                    ]}
                  />
                </Fig>
                <Fig n="05" caption="Long-press a channel: Pin to top, labelled On this phone.">
                  <Shot
                    image={csShots.channelMenu}
                    alt="Giveaways channel menu with Pin to top, labelled On this phone, Mute channel and Notifications."
                    frame="phone"
                    sizes={PHONE}
                    maxWidth="280px"
                    markup={[{ n: 1, top: 79.3, left: 3, width: 46, height: 6 }]}
                  />
                </Fig>
              </div>
            </div>
          </Section>

          {/* 6 · Messaging */}
          <Section id="messaging" n={6} label="Messaging decisions" title="Replies that keep their context, actions within thumb’s reach">
            <p className={s.lede}>{c.messaging.lede}</p>

            <div className={x.decision}>
              <div className={x.decisionText}>
                <span className={`label ${s.decisionN}`}>Decision 01</span>
                <h3 className={s.h3}>Keep the reply docked to the composer</h3>
                <p>
                  Who you are answering, and a short excerpt, sit right above the input with one cancel. The target is held
                  with the draft, not looked up from the feed, so it stays visible when the original scrolls away in busy
                  trade chat. Editing uses the same slot with its own state.
                </p>
                <div className={x.tradeoff}>
                  <p>
                    <span className="label">Chose</span> {c.messaging.tradeoff.chose}
                  </p>
                  <p>
                    <span className="label">Cost</span> {c.messaging.tradeoff.cost}
                  </p>
                  <p>
                    <span className="label">Why</span> {c.messaging.tradeoff.why}
                  </p>
                </div>
              </div>
              <Fig n="06" caption="The docked reply on mobile, above the message box.">
                <Shot
                  image={csShots.reply}
                  alt="Mobile general chat with a reply to player25718 docked directly above the message input."
                  frame="phone"
                  sizes={PHONE}
                  maxWidth="280px"
                  markup={[
                    { n: 1, top: 85.4, left: 2.6, width: 94.8, height: 6.4 },
                    { n: 2, top: 62, left: 3, width: 64, height: 5, tone: "quiet" },
                  ]}
                  connect={[2, 1]}
                />
              </Fig>
            </div>

            <div className={x.decision}>
              <div className={x.decisionText}>
                <span className={`label ${s.decisionN}`}>Decision 02</span>
                <h3 className={s.h3}>Put frequent actions one gesture away</h3>
                <p>
                  Swipe a message to reply. Long-press for six quick reactions plus Reply, Copy, View Profile and Forward,
                  with the full reaction picker one step further. The bottom sheet keeps every action within thumb’s reach.
                </p>
                <p className={s.muted}>
                  Gestures only trigger on deliberate horizontal movement, so they don’t fight vertical scrolling.
                </p>
              </div>
              <Fig n="07" caption="Long-press: six quick reactions, then the message actions.">
                <Shot
                  image={csShots.actions}
                  alt="Mobile message action sheet with six quick reactions and Reply, Add Reaction, Copy Text, View Profile and Forward."
                  frame="phone"
                  sizes={PHONE}
                  maxWidth="280px"
                  markup={[
                    { n: 1, top: 62, left: 2, width: 96, height: 5.6 },
                    { n: 2, top: 69.5, left: 2.5, width: 46, height: 27.5 },
                  ]}
                />
              </Fig>
            </div>

            <div className={x.decision}>
              <div className={x.decisionText}>
                <span className={`label ${s.decisionN}`}>Decision 03</span>
                <h3 className={s.h3}>One composer for everything you send</h3>
                <p>
                  Attachments, emoji, GIFs and stickers all start from the composer, so sharing a screenshot of a trade
                  begins in the same place as sending text.
                </p>
                <Fig caption="On desktop, a reply shows a reference line to the message it answers.">
                  <Shot
                    image={csShots.replyDesktop}
                    alt="Desktop chat: a reply from zl shows a reference line to zboy’s message ‘I want yellow lighting’ above it."
                    frame="crop"
                    sizes="(max-width: 759px) 92vw, 560px"
                    zoom={false}
                  />
                </Fig>
              </div>
              <Fig n="08" caption="Shared screenshots in chat, with the composer’s attachment, emoji, GIF and sticker controls.">
                <Shot
                  image={csShots.chatMedia}
                  alt="Mobile web chat with shared game screenshots, and a composer with attachment, emoji, GIF and sticker controls."
                  frame="phone"
                  sizes={PHONE}
                  maxWidth="280px"
                />
              </Fig>
            </div>

            <div className={x.demo}>
              <div className={x.demoText}>
                <span className="label">Try it · portfolio recreation</span>
                <h3 className={s.h3}>The docked reply, rebuilt for this page</h3>
                <p className={s.muted}>
                  A re-creation in React and TypeScript, not production code and not connected to anything; the
                  conversation is made up. Pointer events drive the swipe past a fixed threshold, and the reply target is
                  held in state and copied into the sent message, so its context survives scrolling.
                </p>
              </div>
              <ReplyComposerDemo />
            </div>
          </Section>

          {/* 7 · Identity and tools */}
          <Section id="identity" n={7} label="Identity & native tools" title="Decorations, a shop and tools beside the conversation">
            <p className={s.lede}>{c.identity.lede}</p>
            <Fig
              n="09"
              caption={
                <>
                  The decoration shop. I created more than 100 items: nameplates, avatar decorations and card frames, each
                  previewed at the proportions members see. <b>1</b> Equipped state, <b>2</b> price in gems and rarity,{" "}
                  <b>3</b> owned state.
                </>
              }
            >
              <Shot
                image={csShots.shop}
                alt="The decoration shop with rows of nameplates and avatar decorations, each with a preview, a gem price, rarity, and Owned or Equipped tags."
                frame="art"
                plate="#0b0a12"
                sizes={WIDE}
                markup={[
                  { n: 1, top: 9, left: 27.2, width: 15.3, height: 31 },
                  { n: 2, top: 28.5, left: 11.4, width: 14.6, height: 9.5 },
                  { n: 3, top: 62, left: 11.3, width: 4.8, height: 4.2 },
                ]}
              />
            </Fig>
            <div className={x.pair}>
              <Fig
                n="10"
                caption={
                  <>
                    Hover cards carry the decorations into the community. <b>1</b> Avatar decoration and frame, <b>2</b>{" "}
                    Gamersberg stats, <b>3</b> the decorated nameplate in the member list.
                  </>
                }
              >
                <Shot
                  image={csShots.hoverCard}
                  alt="A profile hover card in an ornate purple frame, opened from the member list, with a decorated avatar, bio, Gamersberg stats and actions."
                  frame="art"
                  plate="#0b0a12"
                  sizes="(max-width: 759px) 92vw, 460px"
                  markup={[
                    { n: 1, top: 23, left: 16, width: 18, height: 15 },
                    { n: 2, top: 56.5, left: 19.5, width: 38, height: 18 },
                    { n: 3, top: 52.5, left: 61.5, width: 36.5, height: 10, pin: "tl" },
                  ]}
                />
              </Fig>
              <Fig
                n="11"
                caption={
                  <>
                    Tools as channels: stock inside the server. <b>1</b> Availability and rarity, <b>2</b> demand and value.
                  </>
                }
              >
                <Shot
                  image={csShots.stock}
                  alt="Mobile Blox Fruits stock page with item cards for Rocket, Spin, Blade, Diamond, Quake and Tiger, each with availability, rarity, price, demand and value."
                  frame="phone"
                  sizes={PHONE}
                  maxWidth="260px"
                  markup={[
                    { n: 1, top: 24, left: 12.5, width: 35.5, height: 3.6 },
                    { n: 2, top: 31.6, left: 12, width: 37, height: 4 },
                  ]}
                />
              </Fig>
            </div>
            <Qualifier>
              Each server shows the products it wants, or ones Gamersberg adds. How that choice was configured is still to be
              confirmed (see the creator journey), so it is described as the design, not a shipped settings screen.
            </Qualifier>
          </Section>

          {/* 8 · Web and mobile */}
          <Section id="platforms" n={8} label="Web and mobile" title="Designed separately, not shrunk down">
            <p className={s.lede}>{c.platforms.lede}</p>
            <div className={x.tableWrap}>
              <table className={x.table}>
                <caption>{c.platforms.rowsNote}</caption>
                <thead>
                  <tr>
                    <th scope="col">
                      <span className="sr-only">Aspect</span>
                    </th>
                    <th scope="col">Web (desktop)</th>
                    <th scope="col">Mobile (Android, mobile web)</th>
                  </tr>
                </thead>
                <tbody>
                  {c.platforms.rows.map((r) => (
                    <tr key={r.aspect}>
                      <th scope="row">
                        {r.aspect}
                        {!r.shown && <span className={x.notPictured}>Not pictured</span>}
                      </th>
                      <td>{r.web}</td>
                      <td>{r.mobile}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Qualifier>
              Pins live on the device and say “On this phone”. Nothing here implies cross-device sync; synced pins are listed
              under next steps.
            </Qualifier>
          </Section>

          {/* 9 · Engineering */}
          <Section id="engineering" n={9} label="Engineering collaboration" title="Designing with the API in mind">
            <ul className={x.confirmed} role="list">
              {c.engineering.confirmed.map((e) => (
                <li key={e.title}>
                  <span className={x.confirmedTag}>Done</span>
                  <h3 className={s.h4}>{e.title}</h3>
                  <p className={s.muted}>{e.text}</p>
                </li>
              ))}
            </ul>
            <details className={s.more}>
              <summary>Design intentions shared with engineering ({c.engineering.intentions.length})</summary>
              <div className={s.moreBody}>
                <Qualifier>{c.engineering.intentionsNote}</Qualifier>
                <div className={x.tableWrap}>
                  <table className={x.table}>
                    <caption className="sr-only">Design intentions, what they replace, and why they help</caption>
                    <thead>
                      <tr>
                        <th scope="col">We designed for</th>
                        <th scope="col">Instead of</th>
                        <th scope="col">Why it helps</th>
                      </tr>
                    </thead>
                    <tbody>
                      {c.engineering.intentions.map((r) => (
                        <tr key={r.design}>
                          <th scope="row">{r.design}</th>
                          <td>{r.instead}</td>
                          <td>{r.why}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </details>
            <p className={s.muted}>
              Real-time chat and the backend services were built by the wider engineering team.
            </p>
          </Section>

          {/* 10 · Evidence */}
          <Section id="evidence" n={10} label="Evidence, trade-offs, next" title="What the evidence supports, and what comes next">
            <div className={x.evidence}>
              <div>
                <h3 className={s.h4}>What we have</h3>
                <ul className={s.outcome} role="list">
                  {c.evidence.have.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className={s.h4}>What we don’t have</h3>
                <ul className={x.missing} role="list">
                  {c.evidence.missing.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h3 className={s.h3}>Signals we designed for</h3>
              <div className={x.tableWrap}>
                <table className={x.table}>
                  <caption>{c.evidence.signalsNote}</caption>
                  <thead>
                    <tr>
                      <th scope="col">Goal</th>
                      <th scope="col">Qualitative signal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {c.evidence.signals.map((r) => (
                      <tr key={r.goal}>
                        <th scope="row">{r.goal}</th>
                        <td>{r.signal}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className={s.h3}>Trade-offs</h3>
              <div className={x.tableWrap}>
                <table className={x.table}>
                  <caption className="sr-only">What we chose, what it cost, and why it was worth it</caption>
                  <thead>
                    <tr>
                      <th scope="col">We chose</th>
                      <th scope="col">It cost</th>
                      <th scope="col">Why it was worth it</th>
                    </tr>
                  </thead>
                  <tbody>
                    {c.evidence.tradeoffs.map((r) => (
                      <tr key={r.chose}>
                        <th scope="row">{r.chose}</th>
                        <td>{r.cost}</td>
                        <td>{r.why}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className={s.reflection}>
              <h3 className={s.h4}>Next</h3>
              <ul className={x.next} role="list">
                {c.evidence.next.map((n) => (
                  <li key={n.text}>
                    {n.text}
                    {n.proposed && <span className={x.proposed}>Proposed</span>}
                  </li>
                ))}
              </ul>
            </div>
          </Section>
        </div>
      </div>

      <NextProject project={project} />
    </article>
  );
}
