import type { Media, Project, Shot as ShotData } from "@/content/projects";
import { IcebergStory } from "@/components/brand/IcebergStory";
import { CoverArt } from "@/components/work/CoverArt";
import { CaseHeader, Fig, Glance, NextProject, Ownership, Section, Toc, type TocItem } from "./parts";
import { Shot } from "./Shot";
import s from "./Case.module.css";

type ShotMedia = Extract<Media, { kind: "shot" }>;

const SIZES = {
  phone: "(max-width: 899px) 70vw, 300px",
  wide: "(max-width: 1099px) 92vw, 900px",
  half: "(max-width: 759px) 92vw, 440px",
};

/** Generic case-study template (CMS, trading, brand, Material Stories). */
export function CaseStudy({ project, index }: { project: Project; index: number }) {
  const cs = project.caseStudy;
  const labels = cs.decisionLabels ?? (["Interface", "Behaviour"] as [string, string]);
  const story = cs.media.find((x) => x.kind === "story");
  const showcase = cs.media.find((x): x is ShotMedia => x.kind === "shot" && x.placement === "showcase");
  const gallery = cs.media.filter((x): x is ShotMedia => x.kind === "shot" && x.placement !== "showcase");
  const [galleryLabel, galleryTitle] =
    cs.galleryLabels ?? (story ? ["The character", "Meet Peak, in full"] : ["In the product", "More from the product"]);

  const toc: TocItem[] = [
    { id: "overview", label: "Overview" },
    { id: "problem", label: "The problem" },
    { id: "decisions", label: "Key decisions" },
    ...(gallery.length ? [{ id: "product", label: galleryLabel }] : []),
    ...(cs.engineering ? [{ id: "build", label: "How it was built" }] : []),
    { id: "ownership", label: "Ownership" },
    { id: "outcome", label: "Outcome & next" },
  ];
  let n = 0;

  return (
    <article aria-labelledby="case-title" data-surface="paper">
      <CaseHeader project={project} index={index} />
      {project.glance && <Glance items={project.glance} />}

      <div className={`container-case ${s.cover}`}>
        {showcase ? (
          <Fig n="01" caption={showcase.caption}>
            <Shot
              image={showcase.shot}
              alt={showcase.shot.alt}
              frame={showcase.shot.frame}
              url={showcase.shot.url}
              plate={showcase.shot.plate}
              sizes="(max-width: 1280px) 94vw, 1280px"
              priority
            />
          </Fig>
        ) : (
          <CoverArt cover={project.cover} variant="feature" sizes="(max-width: 1280px) 94vw, 1280px" priority />
        )}
      </div>

      {story && story.kind === "story" && <IcebergStory caption={story.caption} />}

      <div className={`container-case ${s.layout}`}>
        <Toc items={toc} />
        <div className={s.content}>
          <Section id="overview" n={++n} label="Overview" title="What it is, and what I did">
            <p className={s.lede}>{cs.overview}</p>
            <dl className={s.split}>
              <div>
                <dt className="label">My contribution</dt>
                <dd>{cs.role.contribution}</dd>
              </div>
              <div>
                <dt className="label">Worked with</dt>
                <dd>{cs.role.collaborators}</dd>
              </div>
            </dl>
          </Section>

          <Section id="problem" n={++n} label="The problem" title="The problem and its constraints">
            <p className={s.lede}>{cs.problem}</p>
            <h3 className={s.h4}>Constraints</h3>
            <ul className={s.bullets}>
              {cs.constraints.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Section>

          <Section id="decisions" n={++n} label="Key decisions" title={`${cs.decisions.length} decisions that shaped it`}>
            <ol className={s.decisions} role="list">
              {cs.decisions.map((d, i) => (
                <li key={d.title} className={s.decision} data-frame={d.shot?.frame}>
                  <div className={s.decisionHead}>
                    <span className={`label ${s.decisionN}`}>Decision {String(i + 1).padStart(2, "0")}</span>
                    <h3 className={s.h3}>{d.title}</h3>
                  </div>
                  {d.shot && (
                    <div className={s.decisionShot}>
                      <DecisionShot shot={d.shot} />
                    </div>
                  )}
                  <div className={s.decisionPair}>
                    <div>
                      <span className="label">{labels[0]}</span>
                      <p>{d.interface}</p>
                    </div>
                    <div>
                      <span className="label">{labels[1]}</span>
                      <p>{d.behaviour}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          {gallery.length > 0 && (
            <Section id="product" n={++n} label={galleryLabel} title={galleryTitle}>
              <div className={s.gallery}>
                {gallery.map((g) => (
                  <Fig key={g.shot.src} caption={g.caption} className={g.shot.frame === "phone" ? undefined : s.galleryWide}>
                    <Shot
                      image={g.shot}
                      alt={g.shot.alt}
                      frame={g.shot.frame}
                      url={g.shot.url}
                      plate={g.shot.plate}
                      sizes={g.shot.frame === "phone" ? SIZES.phone : SIZES.wide}
                      maxWidth={g.shot.frame === "phone" ? "300px" : undefined}
                    />
                  </Fig>
                ))}
              </div>
            </Section>
          )}

          {cs.engineering && (
            <Section id="build" n={++n} label="How it was built" title="From design to a working interface">
              <ul className={s.stack} role="list" aria-label="Stack">
                {cs.engineering.stack.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
              <details className={s.more}>
                <summary>Implementation notes ({cs.engineering.points.length})</summary>
                <div className={s.moreBody}>
                  <ul className={s.points} role="list">
                    {cs.engineering.points.map((p) => (
                      <li key={p.title}>
                        <h3 className={s.h4}>{p.title}</h3>
                        <p>{p.body}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </details>
              <div>
                <h3 className={s.h4}>How it was checked</h3>
                <p className={s.muted}>{cs.engineering.validation}</p>
              </div>
            </Section>
          )}

          <Section id="ownership" n={++n} label="Ownership" title="What I owned, and what the team did">
            <Ownership project={project} />
          </Section>

          <Section id="outcome" n={++n} label="Outcome & next" title="What changed, and what I’d do next">
            <ul className={s.outcome} role="list">
              {cs.outcome.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
            <div className={s.reflection}>
              <h3 className={s.h4}>Next iteration</h3>
              <p>{cs.reflection}</p>
            </div>
          </Section>
        </div>
      </div>

      <NextProject project={project} />
    </article>
  );
}

function DecisionShot({ shot }: { shot: ShotData }) {
  const phone = shot.frame === "phone";
  const art = shot.frame === "art";
  return (
    <Shot
      image={shot}
      alt={shot.alt}
      frame={shot.frame}
      url={shot.url}
      plate={shot.plate}
      sizes={phone || art ? SIZES.phone : SIZES.wide}
      maxWidth={phone ? "300px" : art ? "340px" : undefined}
    />
  );
}
