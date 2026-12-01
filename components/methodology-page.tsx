import Link from "next/link";
import { Activity } from "lucide-react";
import type { Locale } from "@/lib/content";
import { methodologyPageContent } from "@/lib/methodology-content";
import { SiteFooter } from "@/components/site-footer";
import { PageHero, ProseSection } from "@/components/page-hero";
import { SiteHeader } from "@/components/site-header";

/** How the Pulsi index is made, its limits, and where to get the data and code. */
export function MethodologyPage({ locale }: { locale: Locale }) {
  const t = methodologyPageContent[locale];

  return (
    <div className="site-shell contact-shell">
      <SiteHeader
        locale={locale}
        altLangHref={t.altLangHref}
        placement="methodology_header"
      />

      <main id="main" tabIndex={-1}>
        <PageHero eyebrow={t.kicker} title={t.title} lead={t.lead} compact>
          <p className="page-hero-note">{t.updated}</p>
        </PageHero>
        <div className="section contact-band">
        <div className="section-inner">
          {t.sections.map((section) => (
            <ProseSection title={section.title} key={section.title}>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </ProseSection>
          ))}

          <ProseSection title={t.resourcesTitle}>
            <ul className="methodology-resources">
              {t.resources.map((resource) => (
                <li key={resource.href}>
                  <a className="context-link" href={resource.href}>
                    {resource.label}
                  </a>
                  <span>{resource.detail}</span>
                </li>
              ))}
            </ul>
            <p>{t.citation}</p>
            <p>
              {t.corrections.before}
              <Link className="context-link" href={t.corrections.href}>
                {t.corrections.link}
              </Link>
              {t.corrections.after}
            </p>
          </ProseSection>

          <Link className="button button-primary prose-action" href={t.trackerHref}>
            <Activity aria-hidden="true" size={18} />
            {t.trackerLabel}
          </Link>
        </div>
        </div>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
