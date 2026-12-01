import { Code2 } from "lucide-react";
import type { Locale } from "@/lib/content";
import {
  FLAMINGO_MAP_REPO_URL,
  FLAMINGO_MAP_URL,
  mapPageContent,
} from "@/lib/map-content";
import { FlamingoMapEmbed } from "@/components/flamingo-map-embed";
import { SiteFooter } from "@/components/site-footer";
import { PageHero, StatTiles } from "@/components/page-hero";
import { SiteHeader } from "@/components/site-header";

/** /harta: the protest map of the Flamingo Revolution, at home and abroad. */
export function MapPage({ locale }: { locale: Locale }) {
  const t = mapPageContent[locale];

  return (
    <div className="site-shell">
      <SiteHeader
        locale={locale}
        altLangHref={t.altLangHref}
        placement="map_header"
        current="map"
      />

      <main id="main" tabIndex={-1}>
        <PageHero
          eyebrow={t.kicker}
          title={t.title}
          lead={t.body}
        />

        <section className="section map-band">
          <div className="section-inner">
            <StatTiles label={t.kicker} stats={t.stats} three={t.stats.length === 3} />
            <FlamingoMapEmbed
              src={FLAMINGO_MAP_URL}
              title={t.frameTitle}
              loadLabel={t.loadLabel}
              loadNote={t.loadNote}
              previewAlt={t.previewAlt}
              locale={locale}
            />
            <div className="map-meta">
              <p className="map-as-of">{t.asOf}</p>
              {t.languageNote ? <p>{t.languageNote}</p> : null}
              <p>{t.credit}</p>
              <div className="map-meta-links">
                <a href={FLAMINGO_MAP_REPO_URL} target="_blank" rel="noreferrer">
                  <Code2 aria-hidden="true" size={16} />
                  {t.repoLabel}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
