import type { ReactNode } from "react";
import {
  ArrowDown,
  Check,
  ExternalLink,
  FileText,
  HeartPulse,
  Phone,
  Scale,
  ShieldCheck,
  ShoppingBag,
  X,
  type LucideIcon,
} from "lucide-react";
import type { Locale } from "@/lib/content";
import { projectsContent } from "@/lib/projects-content";
import {
  safetyPageContent,
  safetyVideos,
  type SafetyContact,
  type SafetySubsection,
  type SafetyTopic,
  type SafetyTopicId,
} from "@/lib/safety-content";
import { SiteFooter } from "@/components/site-footer";
import { SafetyNav } from "@/components/safety-nav";
import { SafetyVideos } from "@/components/safety-videos";
import { SiteHeader } from "@/components/site-header";

const topicIcons: Record<SafetyTopicId, LucideIcon> = {
  pergatitja: ShoppingBag,
  siguria: ShieldCheck,
  ndalimi: Scale,
  ndihma: HeartPulse,
  kontaktet: Phone,
  dokumentimi: FileText,
};

type Labels = { do: string; dont: string };

/** What a topic holds: its sections, or its kinds of contacts. */
const topicParts = (topic: SafetyTopic) => topic.subsections ?? topic.contacts?.groups ?? [];

const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;

/** Renders the step markup: **bold** and [label](href); in-page links stay in the tab. */
function rich(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const bold = /^\*\*([^*]+)\*\*$/.exec(part);
    if (bold) return <strong key={i}>{bold[1]}</strong>;
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      const external = !link[2].startsWith("#");
      return (
        <a
          key={i}
          href={link[2]}
          className="safety-inline-link"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {link[1]}
        </a>
      );
    }
    return part;
  });
}

/** Contacts that offer the same thing share one description, so a long list stays short. */
function ContactList({ contacts }: { contacts: SafetyContact[] }) {
  const offers = new Map<string, SafetyContact[]>();
  for (const contact of contacts) {
    offers.set(contact.body, [...(offers.get(contact.body) ?? []), contact]);
  }

  return [...offers].map(([body, people]) => (
    <div className="safety-offer" key={body}>
      <p>{body}</p>
      <ul>
        {people.map((contact) => (
          <li className="safety-contact" key={contact.name}>
            <div className="safety-contact-copy">
              <span className="safety-contact-tag">{contact.tag}</span>
              <h4>{contact.name}</h4>
              {contact.link && (
                <a href={contact.link.href} target="_blank" rel="noopener noreferrer">
                  {contact.link.label}
                  <ExternalLink aria-hidden="true" size={14} />
                </a>
              )}
            </div>
            <a
              className="safety-contact-call"
              href={telHref(contact.phone)}
              aria-label={`${contact.name}, ${contact.phone}`}
            >
              <Phone aria-hidden="true" size={17} />
              {contact.phone}
            </a>
          </li>
        ))}
      </ul>
    </div>
  ));
}

function Steps({ steps, labels }: { steps: string[]; labels: Labels }) {
  return (
    <ul className="safety-steps">
      {steps.map((step) => {
        const dont = step.startsWith("!");
        const Mark = dont ? X : Check;
        return (
          <li className={dont ? "is-dont" : undefined} key={step}>
            <Mark aria-label={dont ? labels.dont : labels.do} role="img" size={18} />
            <span>{rich(dont ? step.slice(1) : step)}</span>
          </li>
        );
      })}
    </ul>
  );
}

function SubsectionBody({ sub, labels }: { sub: SafetySubsection; labels: Labels }) {
  if (sub.layout === "law") {
    return (
      <dl className="safety-law">
        {sub.steps.map((step) => {
          const [, source, text] = /^\*\*(.+?):\*\* (.+)$/.exec(step) ?? [null, "", step];
          return (
            <div key={step}>
              <dt>{source}</dt>
              <dd>{rich(text)}</dd>
            </div>
          );
        })}
      </dl>
    );
  }
  if (sub.layout === "kit") {
    return (
      <ul className="safety-kit">
        {sub.steps.map((step) => (
          <li key={step}>{rich(step)}</li>
        ))}
      </ul>
    );
  }

  const donts = sub.steps.filter((step) => step.startsWith("!"));
  if (sub.layout === "sequence" || donts.length === 0) {
    return <Steps steps={sub.steps} labels={labels} />;
  }
  return (
    <div className="safety-split">
      <div>
        <h4>{labels.do}</h4>
        <Steps steps={sub.steps.filter((step) => !step.startsWith("!"))} labels={labels} />
      </div>
      <div className="safety-split-dont">
        <h4>{labels.dont}</h4>
        <Steps steps={donts} labels={labels} />
      </div>
    </div>
  );
}

function TopicBody({ topic, labels }: { topic: SafetyTopic; labels: Labels }) {
  const c = topic.contacts;
  const jumps = topicParts(topic);
  return (
    <>
      {jumps.length > 1 && (
        <ul className="safety-jumps">
          {jumps.map((part) => (
            <li key={part.id}>
              <a href={`#${part.id}`}>{part.title}</a>
            </li>
          ))}
        </ul>
      )}

      {topic.facts && (
        <ul className="safety-facts">
          {topic.facts.map((fact) => (
            <li key={fact.value}>
              <strong>{fact.value}</strong>
              <span>{fact.label}</span>
            </li>
          ))}
        </ul>
      )}

      {topic.subsections && (
        <div className="safety-subsections">
          {topic.subsections.map((sub) => (
            <section className="safety-subsection" id={sub.id} key={sub.id}>
              <h3>{sub.title}</h3>
              <SubsectionBody sub={sub} labels={labels} />
            </section>
          ))}
        </div>
      )}

      {c && (
        <div className="safety-contacts">
          <ContactList contacts={c.confirmed} />
          <div className="safety-unverified">
            <strong>{c.unverified.title}</strong>
            <p>{c.unverified.body}</p>
          </div>
          {c.groups.map((group) => (
            <section className="safety-contact-group" id={group.id} key={group.id}>
              <div className="safety-contact-group-title">
                <h3>{group.title}</h3>
                {/* repeated here: a jump to the group skips the box above */}
                <span>{c.unverified.title}</span>
              </div>
              <ContactList contacts={group.contacts} />
              {group.note && (
                <div className="safety-contact-note">
                  <strong>{group.note.title}</strong>
                  <p>{group.note.body}</p>
                </div>
              )}
            </section>
          ))}
        </div>
      )}
    </>
  );
}

export function SafetyPage({ locale }: { locale: Locale }) {
  const t = safetyPageContent[locale];

  return (
    <div className="site-shell safety-shell">
      <SiteHeader
        locale={locale}
        altLangHref={t.altLangHref}
        placement="safety_header"
        current="safety"
      />

      <main>
        <section className="safety-hero" aria-labelledby="safety-title">
          <div className="section-inner safety-hero-inner">
            <div className="safety-hero-copy">
              <p className="safety-kicker">
                <ShieldCheck aria-hidden="true" size={16} />
                {t.hero.kicker}
              </p>
              <h1 id="safety-title">{t.hero.title}</h1>
              <p className="safety-lead">{t.hero.lead}</p>
            </div>
            <nav className="safety-urgent" aria-labelledby="safety-urgent-title">
              <h2 id="safety-urgent-title">{t.urgent.title}</h2>
              <a className="safety-urgent-call" href="tel:127">
                <Phone aria-hidden="true" size={22} />
                <span>{t.urgent.call}</span>
                <strong>127</strong>
              </a>
              <ul>
                {t.urgent.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>
                      {link.label}
                      <ArrowDown aria-hidden="true" size={17} />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <SafetyVideos
              labels={{ ...t.videos, slider: projectsContent[locale].slider }}
              videos={safetyVideos.map(({ id, length }) => ({ id, length, title: t.videos.titles[id] }))}
            />
            <p className="safety-hero-note">{t.hero.note}</p>
          </div>
        </section>

        <section className="safety-quick section" aria-labelledby="safety-quick-title">
          <div className="section-inner">
            <div className="safety-heading">
              <p className="kicker">{t.quick.kicker}</p>
              <h2 id="safety-quick-title">{t.quick.title}</h2>
              <p>
                {t.quick.body}{" "}
                <a className="context-link" href="#flamingo-bot">
                  {t.quick.ask}
                </a>
              </p>
            </div>
            <div className="link-card-grid">
              {t.topics.map((topic) => {
                const Icon = topicIcons[topic.id];
                return (
                  <a href={`#${topic.id}`} className="link-card" data-topic={topic.id} key={topic.id}>
                    <span className="link-card-icon" aria-hidden="true">
                      <Icon size={21} />
                    </span>
                    <span className="link-card-text">
                      <strong>{topic.kicker}</strong>
                      <small>{topic.summary}</small>
                      <span className="safety-tile-parts">
                        {topicParts(topic).map((part) => (
                          <span key={part.id}>{part.title}</span>
                        ))}
                      </span>
                    </span>
                    <ArrowDown className="link-card-arrow" aria-hidden="true" size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section className="safety-details section">
          <div className="section-inner safety-details-inner">
            <SafetyNav
              label={t.quick.kicker}
              topics={t.topics.map((topic) => ({ id: topic.id, label: topic.kicker }))}
            />
            <div className="safety-topics">
              {t.topics.map((topic) => {
                const Icon = topicIcons[topic.id];
                return (
                  <article className="safety-topic" data-topic={topic.id} id={topic.id} key={topic.id}>
                    <div className="safety-topic-title">
                      <span className="safety-topic-icon" aria-hidden="true">
                        <Icon size={24} />
                      </span>
                      <div>
                        <p className="kicker">{topic.kicker}</p>
                        <h2>{topic.title}</h2>
                        <p>{topic.lead}</p>
                      </div>
                    </div>

                    <div className="safety-topic-body">
                      {topic.phrase && (
                        <div className="safety-phrase">
                          <span>{topic.phrase.label}</span>
                          <blockquote lang="sq">{topic.phrase.text}</blockquote>
                          {topic.phrase.translation && (
                            <p className="safety-phrase-translation">{topic.phrase.translation}</p>
                          )}
                        </div>
                      )}

                      {topic.intro && <p className="safety-topic-intro">{rich(topic.intro)}</p>}

                      <TopicBody topic={topic} labels={t.labels} />

                      {topic.alert && <p className="safety-topic-alert">{topic.alert}</p>}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} note={t.footer} />
    </div>
  );
}
