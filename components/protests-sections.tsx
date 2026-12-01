import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { participation } from "@/data/participation";
import { TrackedLink } from "@/components/analytics-events";
import { SectionHeading } from "@/components/page-hero";
import { StoryList, type StoryRow } from "@/components/story-list";
import type { Locale, SiteContent } from "@/lib/content";
import { content } from "@/lib/content";
import { chromeContent, siteLinks } from "@/lib/chrome-content";
import { explainerContent, explainerPhotos, SISTER_PROTESTS_URL, type Source } from "@/lib/explainer-content";
import { mapSnapshot } from "@/lib/map-content";
import { chapterIds, incidents, protestsContent, type ChapterId } from "@/lib/protests-content";

/** The day's entry in the /pulsi log; the days before 31 May have none. */
function dayHref(locale: Locale, iso: string) {
  const day = participation.find(({ date }) => date === iso)?.day;
  return `${siteLinks(locale).tracker}${day ? `#dita-${day}` : ""}`;
}

/** A row's links: the press, then the day's note on /pulsi; without press, the day's broadcast. */
function daySources(locale: Locale, iso: string, press: Source[] = []) {
  const day = participation.find(({ date }) => date === iso);
  const { sourceLabel, dayNote, dayBroadcast } = protestsContent[locale].violence;
  return [
    ...press.map(({ name, href }) => ({ href, label: `${sourceLabel}: ${name}` })),
    ...(day ? [{ href: dayHref(locale, iso), label: dayNote }] : []),
    ...(day && !press.length ? [{ href: day.source, label: dayBroadcast }] : []),
  ];
}

/** One chapter, always the same: its text on the left, its photo and its rows on the right. */
function Chapter({
  locale,
  id,
  photo,
  media,
  children,
}: {
  locale: Locale;
  id: ChapterId;
  /** the file of one of explainerPhotos */
  photo?: string;
  /** in place of the photo */
  media?: ReactNode;
  children: ReactNode;
}) {
  const p = protestsContent[locale];
  const { name, title, text, next } = p.story[id];
  const number = chapterIds.indexOf(id);
  const following = chapterIds[number + 1];

  return (
    <section
      className={`section chapter${id === "violence" ? " chapter--night" : ""}`}
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="chapter-text">
        <SectionHeading kicker={`${p.chapter} ${number + 1}: ${name}`} title={title} titleId={`${id}-title`}>
          {text.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </SectionHeading>
      </div>
      <div className="chapter-body">
        {media ?? (photo ? <ChapterPhoto locale={locale} src={photo} /> : null)}
        {children}
        {next && following ? (
          <a className="chapter-next" href={`#${following}`}>
            {next}
            <ArrowDown aria-hidden="true" size={22} />
          </a>
        ) : null}
      </div>
    </section>
  );
}

/** A titled part of a chapter; its id is a link target. */
function Part({ id, title, text, children }: { id?: string; title: string; text?: string; children?: ReactNode }) {
  return (
    <div className="chapter-part" id={id}>
      <h3>{title}</h3>
      {text ? <p>{text}</p> : null}
      {children}
    </div>
  );
}

function Rows({ locale, rows }: { locale: Locale; rows: StoryRow[] }) {
  const { more, less } = protestsContent[locale];
  return <StoryList rows={rows} more={more} less={less} />;
}

function figures(stats: Array<{ value: string | number; label: string }>): StoryRow[] {
  return stats.map(({ value, label }) => ({ key: label, label: String(value), figure: true, body: label }));
}

function ChapterPhoto({ locale, src }: { locale: Locale; src: string }) {
  const index = explainerPhotos.findIndex((photo) => photo.src === src);
  const { width, height, author, href, license, licenseHref } = explainerPhotos[index];
  const e = explainerContent[locale];
  return (
    <figure className="chapter-photo">
      <Image src={src} alt={e.photoAlts[index]} width={width} height={height} sizes="(max-width: 900px) 100vw, 55vw" />
      <figcaption className="photo-credit">
        {e.photosLabel}:{" "}
        <a href={href} target="_blank" rel="noreferrer">
          {author}
        </a>
        ,{" "}
        <a href={licenseHref} target="_blank" rel="noreferrer">
          {license}
        </a>{" "}
        ({e.photosNote})
      </figcaption>
    </figure>
  );
}

/** The events of the timeline from one date up to, not including, another; those not named as key are folded. */
function Events({ locale, from, to, keyDays }: { locale: Locale; from: string; to: string; keyDays: string[] }) {
  return (
    <Rows
      locale={locale}
      rows={explainerContent[locale].timeline
        .filter(({ iso }) => iso >= from && iso < to)
        .map(({ date, iso, title, body, source }) => ({
          key: iso,
          label: date,
          iso,
          title,
          body,
          sources: daySources(locale, iso, source ? [source] : []),
          extra: !keyDays.includes(iso),
        }))}
    />
  );
}

/** 1. The lagoon: the background since 2023, up to 30 May. */
export function SparkChapter({ locale }: { locale: Locale }) {
  return (
    <Chapter locale={locale} id="spark" photo="/explainer/flamingos.jpg">
      <Events locale={locale} from="2023" to="2026-05-31" keyDays={["2024-02", "2024-03", "2026-05-30"]} />
    </Chapter>
  );
}

/** 2. Tirana and the country, 31 May to 20 July, and the grievances behind it. */
export function WaveChapter({ locale }: { locale: Locale }) {
  const { causes } = protestsContent[locale];
  return (
    <Chapter locale={locale} id="timeline" photo="/explainer/march.jpg">
      <Events
        locale={locale}
        from="2026-05-31"
        to="2026-07-21"
        keyDays={["2026-05-31", "2026-06-04", "2026-06-17", "2026-06-20"]}
      />
      <Part id="causes" title={causes.title} text={`${causes.topics.map((topic, i) => (i ? topic[0].toLowerCase() + topic.slice(1) : topic)).join("; ")}.`}>
        <Link className="chapter-link" href={siteLinks(locale).scandals}>
          {causes.cta}
        </Link>
      </Part>
    </Chapter>
  );
}

/** The days that carry the violence chapter; the newest incident is always shown too. */
const keyIncidents = ["2026-07-23", "2026-10-13", "2026-10-17", "2026-10-24", "2026-11-28"];

/** 3. The turning point, on the charcoal ground: the figures, then the days, oldest first. */
export function ViolenceChapter({ locale }: { locale: Locale }) {
  const v = protestsContent[locale].violence;
  return (
    <Chapter locale={locale} id="violence" photo="/explainer/october.jpg">
      <Rows locale={locale} rows={figures(v.stats)} />
      <p className="photo-credit">{v.statsNote}</p>
      <Part title={v.incidentsTitle} text={v.bothSides}>
        <Rows
          locale={locale}
          rows={incidents.map(({ iso, date, title, body, sources }, index) => ({
            key: iso,
            label: date[locale],
            iso,
            title: title[locale],
            body: body[locale],
            sources: daySources(locale, iso, sources),
            extra: !keyIncidents.includes(iso) && index < incidents.length - 1,
          }))}
        />
      </Part>
    </Chapter>
  );
}

/** 4. Who has asked for answers, and what came of it. */
export function AccountabilityChapter({ locale }: { locale: Locale }) {
  const { accountability } = protestsContent[locale].violence;
  return (
    <Chapter locale={locale} id="accountability">
      {accountability.map(({ title, items }) => (
        <Part key={title} title={title}>
          <Rows
            locale={locale}
            rows={items.map(({ iso, date, body }) => ({
              key: iso,
              label: date,
              iso,
              body,
              href: dayHref(locale, iso),
            }))}
          />
        </Part>
      ))}
    </Chapter>
  );
}

/** The content lists the newest first; the story runs oldest first and shows the first and the latest two. */
function moments(locale: Locale, items: SiteContent["pastMarches"]["items"]): StoryRow[] {
  const { sourceLabel } = protestsContent[locale].violence;
  return [...items].reverse().map((item, index, all) => ({
    key: item.dateLabel,
    label: item.dateLabel,
    title: item.title,
    place: item.route,
    body: item.summary,
    sources: item.source && [{ href: item.source.href, label: `${sourceLabel}: ${item.source.name}` }],
    extra: index > 0 && index < all.length - 2,
  }));
}

/** 5. The map and its figures, then abroad, in Tirana, and beyond the square (linked as #abroad, #history, #beyond). */
export function DiasporaChapter({ locale }: { locale: Locale }) {
  const c = chromeContent[locale];
  const { mapTeaser, history, pastMarches } = content[locale];
  const { abroad, origin, beyond } = history;
  return (
    <Chapter
      locale={locale}
      id="diaspora"
      media={
        <TrackedLink
          className="chapter-photo chapter-map"
          href={mapTeaser.href}
          eventName="Map Page Opened"
          eventProperties={{ locale, placement: "history_diaspora" }}
        >
          <Image src="/map/flamingo-map-preview.jpg" alt="" width={1280} height={550} sizes="(max-width: 900px) 100vw, 55vw" />
          <span>
            {abroad.mapCta}
            <ArrowRight aria-hidden="true" size={18} />
          </span>
        </TrackedLink>
      }
    >
      <Rows
        locale={locale}
        rows={figures([
          { value: mapSnapshot.protestsAbroad, label: c.protestsAbroad },
          { value: mapSnapshot.citiesAbroad, label: c.cities },
          { value: mapSnapshot.countriesAbroad, label: c.countries },
        ])}
      />
      <p className="photo-credit">{mapTeaser.source}</p>
      <Part id="abroad" title={abroad.title} text={abroad.body}>
        <Rows locale={locale} rows={moments(locale, abroad.moments)} />
      </Part>
      <Part id="history" title={pastMarches.title} text={pastMarches.body}>
        <div id="origin">
          <Rows
            locale={locale}
            rows={[
              { key: "origin", label: origin.kicker, title: origin.title, body: origin.body },
              ...moments(locale, pastMarches.items),
            ]}
          />
        </div>
      </Part>
      <Part id="beyond" title={beyond.title} text={beyond.body}>
        <Rows
          locale={locale}
          rows={[
            ...(beyond.highlight
              ? [
                  {
                    key: "highlight",
                    label: beyond.highlight.dateLabel,
                    title: beyond.highlight.title,
                    place: beyond.highlight.route,
                    body: beyond.highlight.summary,
                  },
                ]
              : []),
            ...beyond.items.map(({ title, body }) => ({ key: title, title, body })),
          ]}
        />
      </Part>
    </Chapter>
  );
}

/** 6. Where things stand, and what the reader can do next. */
export function TodayChapter({ locale }: { locale: Locale }) {
  const e = explainerContent[locale];
  const p = protestsContent[locale];
  const links = siteLinks(locale);
  const latest = participation[participation.length - 1];
  const next = [
    { href: dayHref(locale, latest.date), label: p.violence.latestDay },
    { href: links.demands, label: e.links.demands },
    { href: links.safety, label: p.violence.safetyCta },
    { href: SISTER_PROTESTS_URL, label: p.causes.sister },
  ];
  return (
    <Chapter locale={locale} id="today">
      <Rows locale={locale} rows={figures([{ value: participation.length, label: chromeContent[locale].days }])} />
      <ul className="mission-links">
        {next.map(({ href, label }) => (
          <li key={href}>
            {href.startsWith("/") ? (
              <Link href={href}>
                {label}
                <ArrowRight aria-hidden="true" size={17} />
              </Link>
            ) : (
              <a href={href} target="_blank" rel="noreferrer">
                {label}
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            )}
          </li>
        ))}
      </ul>
      <Link className="button button-primary" href={links.pledge}>
        {content[locale].hero.primaryCta}
      </Link>
    </Chapter>
  );
}

/** Homepage: the square's demands. It keeps the id it has always had, #context. */
export function DemandsSection({ locale }: { locale: Locale }) {
  const { context } = content[locale];

  return (
    <section className="section home-section" id="context" aria-labelledby="context-title">
      <SectionHeading kicker={chromeContent[locale].demands} title={context.title} titleId="context-title" />
      {/* the resignation leads, full width and in red; then the short second one, the two lists side by side, and the last */}
      <ol className="demand-grid">
        {context.demands.map((demand, index) => (
          <li className={`demand-card${index === 0 ? " demand-card--main" : ""}`} key={demand.text}>
            <span className="demand-number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="demand-content">
              <p className="demand-text">{demand.text}</p>
              {demand.items ? (
                <ul className="demand-subgroup">
                  {demand.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
