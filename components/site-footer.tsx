import Link from "next/link";
import { content, type Locale } from "@/lib/content";
import { chromeContent, FLAMINGO_SITE_URL, projectLinks, siteLinks } from "@/lib/chrome-content";
import { contactFooterLabel } from "@/lib/contact-content";
import { privacyFooterLabel } from "@/lib/privacy-content";
import { BrandLogo } from "@/components/brand-logo";

/** The ink band at the bottom of every page: brand, link columns, an optional note, privacy. */
export function SiteFooter({ locale, note }: { locale: Locale; note?: string }) {
  const c = chromeContent[locale];
  const links = siteLinks(locale);
  const contact = contactFooterLabel[locale];
  const privacy = privacyFooterLabel[locale];
  const t = content[locale];
  const columns = [
    {
      title: c.protests,
      links: [
        { href: links.history, label: t.nav.march },
        { href: `${links.history}#abroad`, label: t.history.abroad.kicker },
        { href: `${links.history}#history`, label: t.pastMarches.kicker },
        { href: links.demands, label: c.demands },
      ],
    },
    { title: c.projects, links: projectLinks(locale) },
    {
      title: c.about,
      links: [
        { href: links.about, label: t.mission.kicker },
        { href: links.pledge, label: t.nav.pledge },
        contact,
        { href: links.method, label: c.method },
      ],
    },
  ];

  return (
    <footer className="footer-note">
      <div className="footer-note-main">
        <div className="footer-note-brand">
          <BrandLogo locale={locale} />
          <p>{c.footerText}</p>
          {note ? <p>{note}</p> : null}
        </div>
        <div className="footer-nav">
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2>{column.title}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="footer-note-bottom">
        <span>© 2026 Flamingo Revolution Diaspora</span>
        <Link href={privacy.href}>{privacy.label}</Link>
        <a href={FLAMINGO_SITE_URL} target="_blank" rel="noreferrer">
          {c.sister} <span className="sr-only">{c.externalNote}</span>
        </a>
      </div>
    </footer>
  );
}
