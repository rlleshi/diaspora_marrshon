import type { Locale } from "@/lib/content";
import { contactPageContent } from "@/lib/contact-content";
import { ContactForm } from "@/components/contact-form";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { SiteHeader } from "@/components/site-header";

export function ContactPage({ locale }: { locale: Locale }) {
  const t = contactPageContent[locale];
  const turnstileSiteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
    process.env.TURNSTILE_SITE_KEY ||
    "";

  return (
    <div className="site-shell contact-shell">
      <SiteHeader
        locale={locale}
        altLangHref={t.altLangHref}
        placement="contact_header"
      />

      <main id="main" tabIndex={-1}>
        <PageHero eyebrow={t.kicker} title={t.title} titleId="contact-title" lead={t.lead} compact />
        <div className="section contact-band">
        <div className="section-inner contact-inner">
          <ContactForm locale={locale} content={t.form} turnstileSiteKey={turnstileSiteKey} />
        </div>
        </div>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
