import Link from "next/link";
import type { ReactNode } from "react";
import { getProject, statusLabel, type ItemStatus, type Project } from "@/content/projects";
import { profile } from "@/content/profile";
import s from "./Case.module.css";

export type TocItem = { id: string; label: string };

/** Title block shared by every case study. */
export function CaseHeader({ project, index }: { project: Project; index: number }) {
  const explore = project.track === "explore";
  const num = String(index + 1).padStart(2, "0");
  return (
    <header className={`container-case ${s.head}`}>
      <Link href={explore ? "/#explore" : "/#work"} className={s.back}>
        <span aria-hidden="true">←</span> All work
      </Link>
      <p className={`label ${s.kicker}`}>
        {explore ? "Independent concept" : `Case study ${num}`} · {project.company} · {project.workstream}
      </p>
      <h1 id="case-title" className={s.title}>
        {project.title}
      </h1>
      <p className={s.summary}>{project.summary}</p>
      <ul className={s.chips} role="list" aria-label="Platforms and disciplines">
        {project.platforms.map((p) => (
          <li key={p} className="chip">
            {p}
          </li>
        ))}
        {project.disciplines.map((d) => (
          <li key={d} className="chip">
            {d}
          </li>
        ))}
      </ul>
      {project.live && (
        <p className={s.live}>
          <a href={project.live.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <span className={s.liveDot} aria-hidden="true" />
            See it live
            <span className="sr-only"> at {project.live.label} (opens in a new tab)</span>
            <span aria-hidden="true">↗</span>
          </a>
          <span className={`label ${s.liveUrl}`} aria-hidden="true">
            {project.live.label}
          </span>
        </p>
      )}
    </header>
  );
}

/** The 30-second read: four labelled lines. */
export function Glance({ items, role }: { items: { label: string; text: string }[]; role?: string }) {
  return (
    <section className={`container-case ${s.glanceWrap}`} aria-labelledby="glance-title">
      <div className={s.glance}>
        <h2 id="glance-title" className={`label ${s.glanceTitle}`}>
          At a glance{role ? ` · ${role}` : ""}
        </h2>
        <dl className={s.glanceList}>
          {items.map((g) => (
            <div key={g.label}>
              <dt>{g.label}</dt>
              <dd>{g.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** On-page navigation: a collapsible list on small screens, sticky on wide. */
export function Toc({ items }: { items: TocItem[] }) {
  return (
    <nav className={s.toc} aria-label="On this page">
      <details className={s.tocDetails}>
        <summary className={s.tocSummary}>
          <span className="label">On this page</span>
        </summary>
        <TocList items={items} />
      </details>
      <div className={s.tocWide}>
        <p className="label">On this page</p>
        <TocList items={items} />
      </div>
    </nav>
  );
}

function TocList({ items }: { items: TocItem[] }) {
  return (
    <ol className={s.tocList} role="list">
      {items.map((t, i) => (
        <li key={t.id}>
          <a href={`#${t.id}`}>
            <span className={s.tocN} aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            {t.label}
          </a>
        </li>
      ))}
    </ol>
  );
}

/** A numbered section with a mono label and a descriptive heading. */
export function Section({
  id,
  n,
  label,
  title,
  children,
  wide = false,
}: {
  id: string;
  n: number;
  label: string;
  title: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <section id={id} className={`${s.section} ${wide ? s.sectionWide : ""}`} aria-labelledby={`${id}-title`}>
      <p className={`label ${s.sectionLabel}`} aria-hidden="true">
        {String(n).padStart(2, "0")} · {label}
      </p>
      <h2 id={`${id}-title`} className={s.sectionTitle}>
        {title}
      </h2>
      <div className={s.sectionBody}>{children}</div>
    </section>
  );
}

export function StatusBadge({ status }: { status: ItemStatus }) {
  return (
    <span className={s.badge} data-status={status}>
      {statusLabel[status]}
    </span>
  );
}

/** Scope table + "my part / the wider team". */
export function Ownership({ project }: { project: Project }) {
  const cs = project.caseStudy;
  return (
    <>
      <ul className={s.scope} role="list" aria-label="Scope and status of each part">
        {cs.scope.map((item) => (
          <li key={item.label}>
            <span className={s.scopeLabel}>
              {item.label}
              {item.note && <span className={s.note}>{item.note}</span>}
            </span>
            <StatusBadge status={item.status} />
          </li>
        ))}
      </ul>
      <div className={s.split}>
        <div>
          <h3 className={s.h3}>My part</h3>
          <ul className={s.bullets}>
            {cs.implemented.mine.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        {cs.implemented.team.length > 0 && (
          <div>
            <h3 className={s.h3}>The wider team</h3>
            <ul className={s.bullets}>
              {cs.implemented.team.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}

/** Next project + contact, at the end of every case study. */
export function NextProject({ project }: { project: Project }) {
  const next = project.next ? getProject(project.next) : undefined;
  return (
    <aside className={s.next} aria-labelledby="next-label">
      <div className={`container-case ${s.nextInner}`}>
        {next && (
          <div className={s.nextBlock}>
            <h2 id="next-label" className="label">
              Next case study
            </h2>
            <Link href={`/work/${next.slug}`} className={s.nextLink}>
              <span>{next.title}</span>
              <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path d="M2.5 8h10M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        )}
        <div className={s.nextContact}>
          <p>{profile.contact.lead}</p>
          <p className={s.nextActions}>
            <a className="btn" href={`mailto:${profile.email}`}>
              Email {profile.firstName}
            </a>
            <Link className="btn btn-ghost" href="/#work">
              All work
            </Link>
          </p>
        </div>
      </div>
    </aside>
  );
}

/** Small "evidence boundary" note used beside claims and figures. */
export function Qualifier({ children }: { children: ReactNode }) {
  return (
    <p className={s.qualifier}>
      <span className={`label ${s.qualifierTag}`}>Note</span>
      <span>{children}</span>
    </p>
  );
}

/** Captioned figure wrapper with a figure number. */
export function Fig({ n, caption, children, className }: { n?: string; caption: ReactNode; children: ReactNode; className?: string }) {
  return (
    <figure className={`${s.fig} ${className ?? ""}`}>
      {children}
      <figcaption className={s.figCaption}>
        {n && <span className={`label ${s.figN}`}>Fig. {n}</span>}
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
