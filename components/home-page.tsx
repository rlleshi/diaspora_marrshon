import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  HandHeart,
  Lock,
  Megaphone,
  MessageCircle,
  Plane,
  UserCheck,
  Users,
} from "lucide-react";
import {
  content,
  SHOW_NEXT_MARCH,
  WHATSAPP_INVITE_URL,
  type Locale,
  type SiteContent,
} from "@/lib/content";
import { participation } from "@/data/participation";
import { CopyButton } from "@/components/copy-button";
import { PledgeForm } from "@/components/pledge-form";
import { TrackedLink } from "@/components/analytics-events";
import { MovedSectionRedirect } from "@/components/moved-section-redirect";
import { mapSnapshot } from "@/lib/map-content";
import { ExplainerSection, GallerySection, ProjectsSection } from "@/components/explainer-section";
import { DemandsSection } from "@/components/protests-sections";
import { chromeContent, siteLinks } from "@/lib/chrome-content";
import { explainerContent } from "@/lib/explainer-content";
import { SectionHeading, StatTiles } from "@/components/page-hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const whatsAppInviteUrl = WHATSAPP_INVITE_URL;

// one per step of the hero's call: say when you're coming, bring people, join the square
const callStepIcons = [Plane, Users, Megaphone];

// one per WhatsApp assurance: the group is private, every member is approved, it stays peaceful
const assuranceIcons = [Lock, UserCheck, HandHeart];

function WalkingPersonIcon({
  className,
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="13.5" cy="4.4" r="2.2" fill="currentColor" />
      <path
        d="M12.6 7.4 9.3 12.1l4.4 2.4 2.7 5.6M10.2 12.5 6.7 20M11.2 8.9l-4.1 1.8M13.3 10.3l3.9 2.1"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HomePage({ locale }: { locale: Locale }) {
  const t = content[locale];
  const call = t.hero.call;
  const heroScheduleLabel = t.hero.dateRows
    .map((row) => `${row.time}, ${row.location}`)
    .join("; ");
  const heroDateLabel = heroScheduleLabel
    ? `${t.hero.dateLabel}: ${t.hero.dateText}; ${heroScheduleLabel}`
    : `${t.hero.dateLabel}: ${t.hero.dateText}`;
  const links = siteLinks(locale);
  const c = chromeContent[locale];
  const turnstileSiteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
    process.env.TURNSTILE_SITE_KEY ||
    "";

  return (
    <div className="site-shell">
      <SiteHeader
        locale={locale}
        altLangHref={t.altLangHref}
        placement="home_header"
        current="home"
      />
      <MovedSectionRedirect
        moved={{
          history: `${t.marchPage.href}#history`,
          marshimi: `${t.marchPage.href}#marshimi`,
          mission: links.about,
        }}
      />

      <main className="alternating" id="main" tabIndex={-1}>
      <section className="home-hero">
        <div className="home-hero-content">
          {/* what the site is, in one sentence; the logo above carries the name */}
          <h1
            className="home-hero-title"
            aria-label={`${t.hero.campaignTitle.lead} ${t.hero.campaignTitle.accent} ${t.hero.campaignTitle.tail}`}
          >
            <span className="block-title">{t.hero.campaignTitle.lead}</span>
            <span className="block-title block-title--accent">{t.hero.campaignTitle.accent}</span>
            <span className="block-title">{t.hero.campaignTitle.tail}</span>
          </h1>
          <p className="lead">
            {explainerContent[locale].heroLead} {t.hero.subtitleEmphasis}
          </p>
          <div className="page-hero-actions">
            <a className="button button-primary" href="#pledge">
              <ArrowRight aria-hidden="true" size={20} />
              {t.hero.primaryCta}
            </a>
            <a className="button button-secondary" href="#explainer">
              <ArrowDown aria-hidden="true" size={20} />
              {explainerContent[locale].heroCta}
            </a>
            {SHOW_NEXT_MARCH ? (
              <Link className="button button-secondary" href={`${t.marchPage.href}#marshimi`}>
                <ArrowRight aria-hidden="true" size={20} />
                {t.hero.secondaryCta}
              </Link>
            ) : null}
          </div>
        </div>
        <div className="home-hero-photo">
          <Image
            src="/diaspora-march-hero.jpeg"
            alt=""
            width={1280}
            height={853}
            priority
            sizes="(max-width: 900px) 100vw, 75vw"
          />
        </div>
          {call ? (
            <div className="hero-call">
              <div className="ticket-main">
              <p className="hero-call-label">{call.label}</p>
              <p className="hero-call-title">{call.title}</p>
              <p className="hero-call-subtitle">{call.subtitle}</p>
              {call.date ? (
                <p className="hero-call-date">
                  <span className="hero-call-date-day">{call.date.day}</span>
                  <span className="hero-call-date-copy">
                    <span className="hero-call-date-month">{call.date.month}</span>
                    <span className="hero-call-date-meta">{call.date.meta}</span>
                    {call.date.note ? (
                      <span className="hero-call-date-note">{call.date.note}</span>
                    ) : null}
                  </span>
                </p>
              ) : null}
              </div>
              <div className="ticket-stub">
              <ol className="hero-call-steps">
                {call.steps.map((step, index) => {
                  const StepIcon = callStepIcons[index];
                  return (
                    <li key={step}>
                      <span className="hero-call-step-icon">
                        <StepIcon aria-hidden="true" size={17} />
                      </span>
                      {step}
                    </li>
                  );
                })}
              </ol>
              </div>
            </div>
          ) : (
            <div className="hero-date" aria-label={heroDateLabel}>
              <span className="hero-date-day">{t.hero.dateDay}</span>
              <span className="hero-date-copy">
                <span className="hero-date-month">{t.hero.dateMonth}</span>
                <span className="hero-date-meta">{t.hero.dateMeta}</span>
                {t.hero.dateRows.length > 0 ? (
                  <span className="hero-date-schedule">
                    {t.hero.dateRows.map((row, index) => (
                      <span
                        className="hero-date-row"
                        key={`${row.time}-${row.location}`}
                      >
                        <span className="hero-date-time-track">
                          <span className="hero-date-time">{row.time}</span>
                          {index < t.hero.dateRows.length - 1 ? (
                            <span className="hero-date-walk-marker">
                              <span
                                aria-hidden="true"
                                className="hero-date-walk-arrow"
                              />
                              <WalkingPersonIcon className="hero-date-walker" />
                            </span>
                          ) : null}
                        </span>
                        <span className="hero-date-location">
                          {row.location}
                          {row.note ? (
                            <span className="hero-date-note">{row.note}</span>
                          ) : null}
                        </span>
                      </span>
                    ))}
                  </span>
                ) : null}
              </span>
            </div>
          )}
      </section>
        <section className="section home-section" id="numbers" aria-labelledby="numbers-title">
          <SectionHeading kicker={c.numbers} title={c.boardLabel} titleId="numbers-title" />
          <StatTiles
            stats={[
              { value: participation.length, label: c.days },
              { value: mapSnapshot.protestsAbroad, label: c.protestsAbroad },
              { value: mapSnapshot.citiesAbroad, label: c.cities },
              { value: mapSnapshot.countriesAbroad, label: c.countries },
            ]}
          />
          <p className="photo-credit">{t.mapTeaser.source}</p>
        </section>

        <ExplainerSection locale={locale} />

        <DemandsSection locale={locale} />

        <GallerySection locale={locale} />

        <ProjectsSection locale={locale} />

        <section className="section home-section pledge-band" id="pledge">
          <div className="section-inner pledge-grid">
            <div className="section-copy">
              <p className="kicker">{c.join}</p>
              <h2 id="pledge-title">{t.pledgeIntro.title}</h2>
              <div className="assurance-list">
                {t.pledgeIntro.assurances.map((assurance, index) => {
                  const AssuranceIcon = assuranceIcons[index];
                  return (
                    <span key={assurance}>
                      <AssuranceIcon aria-hidden="true" size={17} />
                      {assurance}
                    </span>
                  );
                })}
              </div>
            </div>
            <WhatsAppIntakePanel content={t.whatsapp} locale={locale} />
            <div className="hidden-pledge-form" hidden>
              <PledgeForm
                locale={locale}
                content={t.form}
                turnstileSiteKey={turnstileSiteKey}
              />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}

function WhatsAppIntakePanel({
  content,
  locale,
}: {
  content: SiteContent["whatsapp"];
  locale: Locale;
}) {
  return (
    <aside className="whatsapp-panel" aria-labelledby="pledge-title">
      <div className="qr-card">
        <img src="/whatsapp-intake-qr.svg" alt={content.qrAlt} />
        <TrackedLink
          className="button button-primary"
          href={whatsAppInviteUrl}
          target="_blank"
          rel="noreferrer"
          eventName="WhatsApp Opened"
          eventProperties={{ locale, placement: "qr_panel" }}
        >
          <MessageCircle aria-hidden="true" size={20} />
          {content.openLabel}
        </TrackedLink>
      </div>

      <details className="template-panel">
        <summary>{content.templateTitle}</summary>
        <pre>{content.template}</pre>
        <CopyButton
          text={content.template}
          label={content.copyLabel}
          doneLabel={content.copiedLabel}
        />
      </details>
    </aside>
  );
}
