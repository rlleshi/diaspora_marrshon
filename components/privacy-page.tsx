import Link from "next/link";
import { Mail } from "lucide-react";
import type { Locale } from "@/lib/content";
import { privacyPageContent } from "@/lib/privacy-content";
import { SiteFooter } from "@/components/site-footer";
import { PageHero, ProseSection } from "@/components/page-hero";
import { SiteHeader } from "@/components/site-header";

export function PrivacyPage({ locale }: { locale: Locale }) {
  const t = privacyPageContent[locale];

  return (
    <div className="site-shell contact-shell">
      <SiteHeader
        locale={locale}
        altLangHref={t.altLangHref}
        placement="privacy_header"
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

          <Link className="button button-primary prose-action" href={t.contactHref}>
            <Mail aria-hidden="true" size={18} />
            {t.contactLabel}
          </Link>
        </div>
        </div>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
