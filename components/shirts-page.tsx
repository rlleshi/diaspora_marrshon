import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Download,
} from "lucide-react";
import type { Locale } from "@/lib/content";
import {
  shirtCountries,
  shirtDownloadName,
  shirtImagePath,
  shirtsPageContent,
  type ShirtVersion,
} from "@/lib/shirts-content";
import { TrackedLink } from "@/components/analytics-events";
import { SiteFooter } from "@/components/site-footer";
import { PageHero, SectionHeading } from "@/components/page-hero";
import { SiteHeader } from "@/components/site-header";

const versionOrder: ShirtVersion[] = ["black", "white"];

export function ShirtsPage({ locale }: { locale: Locale }) {
  const t = shirtsPageContent[locale];

  return (
    <div className="site-shell">
      <SiteHeader
        locale={locale}
        altLangHref={t.altLangHref}
        placement="shirts_header"
        current="shirts"
      />

      <main className="alternating" id="main" tabIndex={-1}>
        <PageHero
          eyebrow={t.hero.kicker}
          title={t.hero.title}
          lead={t.hero.body}
          aside={
            <div className="shirts-hero-preview" aria-hidden="true">
              <Image
                src="/shirts/black-germany.jpg"
                alt=""
                width={256}
                height={448}
                priority
              />
              <Image
                src="/shirts/white-germany.jpg"
                alt=""
                width={256}
                height={488}
                priority
              />
            </div>
          }
        >
          <div className="page-hero-actions">
              <TrackedLink
                className="button button-primary"
                href="/shirts/diaspora-shirts-preview.zip"
                download="diaspora-shirts-preview.zip"
                eventName="Shirts Downloaded"
                eventProperties={{ locale, type: "all" }}
              >
                <Download aria-hidden="true" size={20} />
                {t.hero.downloadAll}
              </TrackedLink>
          </div>
        </PageHero>

        {versionOrder.map((version, index) => {
          const versionContent = t.versions[version];

          return (
            <section className="section" key={version}>
              <div className="section-inner">
                {index === 0 ? (
                  <aside className="shirt-notice">
                    <strong>{t.notice.title}</strong>
                    <p>{t.notice.body}</p>
                    <Link className="shirt-notice-link" href={t.notice.link.href}>
                      {t.notice.link.label}
                      <ArrowRight aria-hidden="true" size={16} />
                    </Link>
                  </aside>
                ) : null}
                <SectionHeading title={versionContent.title}>
                  <p>{versionContent.body}</p>
                </SectionHeading>

                <div className="shirt-grid">
                  {shirtCountries.map((country) => {
                    const countryLabel = country.labels[locale];
                    const imagePath = shirtImagePath(version, country);

                    return (
                      <article className="shirt-card" key={country.slug}>
                        <Image
                          src={imagePath}
                          alt={t.previewAlt(versionContent.title, countryLabel)}
                          width={256}
                          height={version === "black" ? 448 : 488}
                          sizes="(max-width: 620px) 50vw, 256px"
                        />
                        <div className="shirt-card-footer">
                          <h3>{countryLabel}</h3>
                          <TrackedLink
                            className="download-link"
                            href={imagePath}
                            download={shirtDownloadName(version, country)}
                            eventName="Shirt Downloaded"
                            eventProperties={{
                              locale,
                              version,
                              country: country.slug,
                            }}
                          >
                            <Download aria-hidden="true" size={18} />
                            {t.downloadLabel}
                          </TrackedLink>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
