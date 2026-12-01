import type { ReactNode } from "react";

/** The top of every page: a charcoal band with label, title, lead, and an optional side. */
export function PageHero({
  eyebrow,
  title,
  titleId,
  lead,
  children,
  aside,
  compact = false,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  titleId?: string;
  lead?: ReactNode;
  /** under the lead: buttons, notes */
  children?: ReactNode;
  aside?: ReactNode;
  /** smaller title and padding, for long titles or pages whose content should start high */
  compact?: boolean;
}) {
  return (
    <section
      className={`page-hero${aside ? " page-hero--split" : ""}${compact ? " page-hero--compact" : ""}`}
    >
      <div className="page-hero-content">
        <p className="eyebrow">{eyebrow}</p>
        <h1 id={titleId}>
          <span className="page-title">{title}</span>
        </h1>
        {lead ? <p className="lead">{lead}</p> : null}
        {children}
      </div>
      {aside}
    </section>
  );
}

/** "On this page": the list of in-page links beside a hero. */
export function PageHeroPanel({
  title,
  links,
}: {
  title: string;
  links: Array<{ href: string; label: string }>;
}) {
  return (
    <nav className="page-hero-panel" aria-label={title}>
      <h2>{title}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** The key numbers, one framed tile each. */
export function StatTiles({
  label,
  stats,
  three = false,
}: {
  label?: string;
  stats: Array<{ value: ReactNode; label: string; note?: string }>;
  /** three tiles in a row */
  three?: boolean;
}) {
  return (
    <ul className={`stat-tiles${three ? " stat-tiles--three" : ""}`} aria-label={label}>
      {stats.map((stat) => (
        <li key={stat.label}>
          <strong>{stat.value}</strong>
          <span>{stat.label}</span>
          {stat.note ? <small>{stat.note}</small> : null}
        </li>
      ))}
    </ul>
  );
}

/** The top of a section: label, title, and what follows under them. */
export function SectionHeading({
  kicker,
  title,
  titleId,
  children,
}: {
  kicker?: ReactNode;
  title: ReactNode;
  titleId?: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading">
      {kicker ? <p className="kicker">{kicker}</p> : null}
      <h2 id={titleId}>{title}</h2>
      {children}
    </div>
  );
}

/** A part of a text page: its title on the left, a pink rule, the text on the right. */
export function ProseSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="prose-section">
      <h2>{title}</h2>
      <div className="prose-content">{children}</div>
    </section>
  );
}
