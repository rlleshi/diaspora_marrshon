import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { content, type Locale } from "@/lib/content";
import { aboutContent } from "@/lib/about-content";
import { chromeContent, siteLinks } from "@/lib/chrome-content";
import { contactFooterLabel } from "@/lib/contact-content";
import { PageHero } from "@/components/page-hero";
import { ProfessionWall } from "@/components/profession-wall";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

/** /rreth-nesh: one idea per section, its name on the left and what it means on the right. */
export function AboutPage({ locale }: { locale: Locale }) {
  const t = content[locale];
  const a = aboutContent[locale];
  const links = siteLinks(locale);
  const contactHref = contactFooterLabel[locale].href;

  return (
    <div className="site-shell">
      <SiteHeader
        locale={locale}
        altLangHref={locale === "sq" ? "/en/rreth-nesh" : "/rreth-nesh"}
        placement="about_header"
        current="about"
      />

      <main className="alternating" id="main" tabIndex={-1}>
        <PageHero
          eyebrow={chromeContent[locale].about}
          title={t.mission.title}
          lead={a.lead}
        >
          <div className="page-hero-actions">
            <Link className="button button-primary" href={links.pledge}>
              {t.hero.primaryCta}
            </Link>
            <Link className="button button-secondary" href={contactHref}>
              {a.contactCta}
            </Link>
          </div>
        </PageHero>

        <AboutSection id="who" kicker={a.who.kicker} title={a.who.title}>
          <div className="mission-copy">
            {a.who.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <h3 className="wall-title">{a.who.listTitle}</h3>
          <ProfessionWall
            label={a.who.listTitle}
            items={a.who.professions}
            pauseLabel={a.who.pauseLabel}
            playLabel={a.who.playLabel}
          />
        </AboutSection>

        <AboutSection id="mission" kicker={a.mission.kicker} title={a.mission.title}>
          <div className="mission-copy">
              {t.mission.paragraphs.map((paragraph) => (
                <p key={paragraph}>
                  {/* "[text](https://…)" in the copy becomes a link; split gives text, label, href, text… */}
                  {paragraph
                    .split(/\[([^\]]+)\]\((https:[^)\s]+)\)/)
                    .map((part, index, parts) =>
                      index % 3 === 1 ? (
                        <a key={index} href={parts[index + 1]} target="_blank" rel="noreferrer">
                          {part}
                        </a>
                      ) : index % 3 === 2 ? null : (
                        part
                      ),
                    )}
                </p>
              ))}
          </div>
          <AboutLinks
            links={[
              { href: links.demands, label: t.mission.links.demands },
              { href: links.history, label: t.mission.links.history },
            ]}
          />
        </AboutSection>

        <AboutSection id="principle" kicker={t.mission.principle.kicker} title={a.principle.title} night>
            <figure className="principle-card" aria-labelledby="principle-heading">
              <blockquote cite={t.mission.principle.href}>
                {t.mission.principle.quote.map((paragraph) => (
                  <p key={paragraph}>
                    {paragraph.split(/\*\*(.+?)\*\*/).map((part, index) =>
                      index % 2 === 1 ? <strong key={index}>{part}</strong> : part,
                    )}
                  </p>
                ))}
              </blockquote>
              <figcaption>
                <strong>{t.mission.principle.author}</strong>,{" "}
                <a href={t.mission.principle.href} target="_blank" rel="noreferrer">
                  <cite>{t.mission.principle.work}</cite>
                </a>
              </figcaption>
              <p className="principle-gloss">
                {t.mission.principle.gloss.split(/\*\*(.+?)\*\*/).map((part, index) =>
                  index % 2 === 1 ? (
                    <strong key={index} className="principle-punch">
                      {part}
                    </strong>
                  ) : (
                    part
                  ),
                )}
              </p>
            </figure>
        </AboutSection>

        <AboutSection id="rules" kicker={a.rules.kicker} title={t.rules.title}>
          <p className="about-text">{t.rules.body}</p>
          <ol className="about-rules">
            {t.rules.items.map((rule) => (
              <li key={rule.title}>
                <h3>{rule.title}</h3>
                <p>{rule.body}</p>
              </li>
            ))}
          </ol>
        </AboutSection>

        <AboutSection id="transparency" kicker={a.transparency.kicker} title={a.transparency.title}>
          <p className="about-text">{a.transparency.body}</p>
          <AboutLinks links={a.transparency.links} />
          <p className="about-text about-credit">{a.sources.body}</p>
          <ul className="about-sources">
            {a.sources.items.map((item) => (
              <li key={item.name}>
                <AboutLink href={item.href}>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </AboutLink>
              </li>
            ))}
          </ul>
        </AboutSection>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}

function AboutSection({
  id,
  kicker,
  title,
  night = false,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  /** the charcoal ground */
  night?: boolean;
  children: ReactNode;
}) {
  const ground = night ? " about-section--night" : "";
  return (
    <section className={`section about-section${ground}`} id={id} aria-labelledby={`${id}-heading`}>
      <div className="about-label">
        <p className="kicker">{kicker}</p>
        <h2 id={`${id}-heading`}>{title}</h2>
      </div>
      <div className="about-content">{children}</div>
    </section>
  );
}

function AboutLinks({ links }: { links: Array<{ href: string; label: string }> }) {
  return (
    <ul className="mission-links">
      {links.map((link) => (
        <li key={link.href}>
          <AboutLink href={link.href}>{link.label}</AboutLink>
        </li>
      ))}
    </ul>
  );
}

/** A row link; other sites open in a new tab and say so with their arrow. */
function AboutLink({ href, children }: { href: string; children: ReactNode }) {
  return href.startsWith("/") ? (
    <Link href={href}>
      {children}
      <ArrowRight aria-hidden="true" size={17} />
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
      <ArrowUpRight aria-hidden="true" size={17} />
    </a>
  );
}
