import Link from "next/link";
import { Mail } from "lucide-react";
import type { Locale } from "@/lib/content";
import { SPEECH_DEMO_SRC, speechPageContent } from "@/lib/speech-content";
import { SpeechDemoEmbed } from "@/components/speech-demo-embed";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

/** Same layout as the privacy page, with the demo on top. */
export function SpeechPage({ locale }: { locale: Locale }) {
  const t = speechPageContent[locale];

  return (
    <div className="site-shell contact-shell">
      <SiteHeader locale={locale} altLangHref={t.altLangHref} placement="speech_header" />

      <main className="section contact-band">
        <div className="section-inner privacy-inner">
          <div className="section-heading">
            <p className="kicker">{t.kicker}</p>
            <h1>{t.title}</h1>
            <p>{t.lead}</p>
          </div>

          <SpeechDemoEmbed src={SPEECH_DEMO_SRC} {...t.demo} locale={locale} />
          <p className="speech-demo-links">
            {t.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ))}
          </p>

          {t.sections.map((section) => (
            <section className="privacy-section" key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}

          <Link className="button button-primary privacy-contact" href={t.contactHref}>
            <Mail aria-hidden="true" size={18} />
            {t.contactLabel}
          </Link>
        </div>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
