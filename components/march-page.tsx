import Image from "next/image";
import {
  Activity,
  ArrowDown,
  Backpack,
  CheckCircle2,
  Droplets,
  Footprints,
  MapPinned,
  Timer,
  Utensils,
} from "lucide-react";
import { content, SHOW_NEXT_MARCH, type Locale } from "@/lib/content";
import {
  AccountabilityChapter,
  DiasporaChapter,
  SparkChapter,
  TodayChapter,
  ViolenceChapter,
  WaveChapter,
} from "@/components/protests-sections";
import { MovedSectionRedirect } from "@/components/moved-section-redirect";
import { chapterIds, protestsContent } from "@/lib/protests-content";
import { chromeContent, siteLinks } from "@/lib/chrome-content";
import { SectionViewTracker, TrackedLink } from "@/components/analytics-events";
import { SiteFooter } from "@/components/site-footer";
import { PageHero, PageHeroPanel, SectionHeading } from "@/components/page-hero";
import { SiteHeader } from "@/components/site-header";
import routeMapImage from "@/docs/marshimi_i_diaspores_bulevard_sheshi.png";

const googleMapsRouteUrl =
  "https://www.google.com/maps/dir/?api=1&origin=Sheshi+N%C3%ABn%C3%AB+Tereza%2C+Tiran%C3%AB&destination=Sheshi+Sk%C3%ABnderbej%2C+Tiran%C3%AB&travelmode=walking";

const practicalAdviceIcons = [
  Droplets,
  Utensils,
  Timer,
  Footprints,
  Activity,
  Backpack,
];

/**
 * /marshimi, "Protestat": one story in six chapters (chapterIds), with the violence as its
 * turning point. It began as the march page, so the URL stays and the parts keep the ids they
 * had (#history, #abroad, #beyond, #marshimi). The demands are on the homepage.
 */
export function MarchPage({ locale }: { locale: Locale }) {
  const t = content[locale];
  const p = protestsContent[locale];
  const routeLayoutClassName = t.itinerary.showMap
    ? "route-layout"
    : "route-layout route-layout-single";

  return (
    <div className="site-shell">
      <SiteHeader
        locale={locale}
        altLangHref={locale === "sq" ? "/en/marshimi" : "/marshimi"}
        placement="march_header"
        current="march"
      />

      <MovedSectionRedirect moved={{ context: siteLinks(locale).demands }} />

      <main className="alternating" id="main" tabIndex={-1}>
        <PageHero
          eyebrow={chromeContent[locale].protests}
          title={p.hero.title}
          lead={p.hero.lead}
          aside={
            <PageHeroPanel
              title={chromeContent[locale].onThisPage}
              links={[
                ...chapterIds.map((id, index) => ({ href: `#${id}`, label: `${index + 1}. ${p.story[id].name}` })),
                ...(SHOW_NEXT_MARCH ? [{ href: "#marshimi", label: t.march.kicker }] : []),
              ]}
            />
          }
        >
          <div className="page-hero-actions">
            <a className="button button-primary" href="#violence">
              <ArrowDown aria-hidden="true" size={20} />
              {p.hero.cta}
            </a>
          </div>
        </PageHero>

        <SparkChapter locale={locale} />

        <WaveChapter locale={locale} />

        <ViolenceChapter locale={locale} />

        <AccountabilityChapter locale={locale} />

        <DiasporaChapter locale={locale} />

        <TodayChapter locale={locale} />

        {SHOW_NEXT_MARCH ? (
          <section className="section marshimi-band" id="marshimi">
            <SectionViewTracker
              targetId="marshimi"
              eventName="March Section Viewed"
              eventProperties={{ locale }}
            />
            <div className="section-inner">
              <SectionHeading kicker={t.march.kicker} title={t.march.title}>
                <p>{t.march.body}</p>
              </SectionHeading>

              <div className="marshimi-part">
                <div className="marshimi-part-head">
                  <h3>{t.itinerary.title}</h3>
                  <p className="route-date">{t.itinerary.dateLine}</p>
                  <p>{t.itinerary.body}</p>
                </div>
                <div className={routeLayoutClassName}>
                  <div className="route-timeline">
                    <div className="route-visual" aria-hidden="true">
                      <MapPinned size={34} />
                      <div className="route-line">
                        {t.itinerary.points.map((point) => (
                          <span key={point.time} />
                        ))}
                      </div>
                    </div>
                    <ol className="timeline">
                      {t.itinerary.points.map((point) => (
                        <li key={`${point.time}-${point.title}`}>
                          <span className="timeline-time">{point.time}</span>
                          <div>
                            <h3>{point.title}</h3>
                            <p>{point.body}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <figure className="route-map">
                    {t.itinerary.showMap ? (
                      <a
                        href={routeMapImage.src}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={t.itinerary.mapOpenLabel}
                      >
                        <Image
                          src={routeMapImage}
                          alt={t.itinerary.mapAlt}
                          sizes="(max-width: 900px) calc(100vw - 28px), 520px"
                        />
                      </a>
                  ) : null}
                  <TrackedLink
                    className="route-map-link"
                    href={googleMapsRouteUrl}
                    target="_blank"
                    rel="noreferrer"
                    eventName="Google Maps Opened"
                    eventProperties={{ locale, placement: "route_map" }}
                  >
                    <MapPinned aria-hidden="true" size={18} />
                    {t.itinerary.mapExternalLabel}
                  </TrackedLink>
                </figure>
              </div>
            </div>

            <div className="marshimi-part">
              <div className="marshimi-part-head">
                <h3>{t.rules.title}</h3>
                <p>{t.rules.body}</p>
              </div>
              <div className="rules-grid">
                {t.rules.items.map((item) => (
                  <article className="rule-item" key={item.title}>
                    <CheckCircle2 aria-hidden="true" size={22} />
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="marshimi-part" hidden>
              <div className="marshimi-part-head">
                <h3>{t.practicalAdvice.title}</h3>
                <p>{t.practicalAdvice.body}</p>
              </div>
              <div className="advice-grid">
                {t.practicalAdvice.items.map((item, index) => {
                  const AdviceIcon =
                    practicalAdviceIcons[index] ?? CheckCircle2;

                  return (
                    <article className="advice-item" key={item.title}>
                      <span className="advice-icon">
                        <AdviceIcon aria-hidden="true" size={22} />
                      </span>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.body}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
        ) : null}

      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
