import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Activity } from "lucide-react";
import { formatDate } from "@/components/participation/DayLog";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  isMeasured,
  participation,
  participationEvents,
  type MeasuredDay,
  type ParticipationDay,
} from "@/data/participation";
import { pageMetadata } from "@/lib/metadata";
import { dayByDate, dayPath, standing, weekday } from "@/lib/pulsi-days";

type Locale = "sq" | "en";

const WEEKDAYS: Record<Locale, string[]> = {
  sq: ["e diel", "e hënë", "e martë", "e mërkurë", "e enjte", "e premte", "e shtunë"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
};

/** "që nga 28 nëntori" takes the month's definite form. */
const SQ_MONTHS_DEFINITE = ["janari", "shkurti", "marsi", "prilli", "maji", "qershori", "korriku", "gushti", "shtatori", "tetori", "nëntori", "dhjetori"];

const COPY = {
  sq: {
    kicker: (n: number) => `Pulsi i protestës · Dita ${n}`,
    heading: (date: string) => `Protesta në Tiranë, ${date}`,
    metaTitle: (date: string, label: string | null, measured: boolean) =>
      `${label ? `${label}, ${date}: ` : `Protesta në Tiranë, ${date}: `}${
        measured
          ? label ? "pjesëmarrja në protestën e Tiranës dhe çfarë ndodhi" : "pjesëmarrja dhe çfarë ndodhi"
          : label ? "çfarë ndodhi në protestën e Tiranës" : "çfarë ndodhi"
      } | Flamingo Revolution Diaspora`,
    lead: (date: string, peak: string) => `Më ${date} piku i pjesëmarrjes sipas Pulsit ishte ${peak}.`,
    since: (date: string) => `Ishte dita më e madhe që nga ${date}.`,
    record: "Ishte dita më e madhe e protestës.",
    recordThen: "Ishte dita më e madhe e protestës deri atëherë.",
    peak: "Piku",
    mean: "Mesatarja",
    median: "Mediana",
    rank: "Renditja",
    rankValue: (rank: number, total: number) => `${rank} nga ${total} ditë me shifër`,
    noFigure: "pa shifër",
    scale: "100 është dita më e madhe (20 qershor 2026) dhe ditët e tjera maten në raport me të. Indeksi nuk është numër pjesëmarrësish.",
    how: "Si llogaritet",
    spark: "Piku i çdo dite që nga 31 maji 2026, në shkallë logaritmike; boshllëqet janë ditë pa shifër dhe vija vertikale shënon këtë ditë.",
    what: "Çfarë ndodhi",
    stream: "Videoja e ditës",
    report: "Kronika e ditës",
    moreSources: "Për shifrën u analizuan edhe:",
    ask: "Pyet Flamingon për këtë ditë",
    day: (n: number) => `Dita ${n}`,
    all: "Të gjitha ditët te Pulsi",
    trackerHref: "/pulsi",
    methodHref: "/pulsi/metodologjia",
  },
  en: {
    kicker: (n: number) => `Protest Pulse · Day ${n}`,
    heading: (date: string) => `Protest in Tirana, ${date}`,
    metaTitle: (date: string, label: string | null, measured: boolean) =>
      `${label ? `${label}, ${date}: ` : `Albania protest in Tirana, ${date}: `}${
        measured
          ? label ? "Tirana protest turnout and what happened" : "turnout and what happened"
          : label ? "what happened at the Tirana protest" : "what happened"
      } | Flamingo Revolution Diaspora`,
    lead: (date: string, peak: string) => `On ${date}, Pulsi's participation index peaked at ${peak}.`,
    since: (date: string) => `It was the biggest day since ${date}.`,
    record: "It was the biggest day of the protest.",
    recordThen: "It was the biggest day of the protest up to then.",
    peak: "Peak",
    mean: "Mean",
    median: "Median",
    rank: "Rank",
    rankValue: (rank: number, total: number) => `${rank} of ${total} days with a figure`,
    noFigure: "no figure",
    scale: "100 is the biggest day (20 June 2026) and every other day is measured against it. The index is not an attendance figure.",
    how: "How it's counted",
    spark: "Every day's peak since 31 May 2026, on a log scale; gaps are days without a figure, and the vertical line marks this day.",
    what: "What happened",
    stream: "The day's video",
    report: "The day's coverage",
    moreSources: "Also analysed for the figure:",
    ask: "Ask Flamingo about this day",
    day: (n: number) => `Day ${n}`,
    all: "Every day on Pulsi",
    trackerHref: "/en/pulsi",
    methodHref: "/en/pulsi/metodologjia",
  },
};

/** The comparison date, with its year only when that differs from the day's own. */
function sinceDate(iso: string, year: number, locale: Locale) {
  const [y, m, d] = iso.split("-").map(Number);
  const tail = y === year ? "" : ` ${y}`;
  return locale === "sq" ? `${d} ${SQ_MONTHS_DEFINITE[m - 1]}${tail}` : `${formatDate(iso, "en").replace(/ \d{4}$/, "")}${tail}`;
}

/** The opening sentences for a day with a figure, and its standing. */
function lead(day: MeasuredDay, locale: Locale) {
  const t = COPY[locale];
  const s = standing(day);
  const compare = s.compare;
  const sentence =
    compare?.kind === "record"
      ? t.record
      : compare?.kind === "record-then"
        ? t.recordThen
        : compare?.kind === "since"
          ? t.since(sinceDate(compare.since.date, Number(day.date.slice(0, 4)), locale))
          : "";
  return { text: [t.lead(formatDate(day.date, locale), day.peak.toFixed(1)), sentence].filter(Boolean).join(" "), standing: s };
}

function noteText(day: ParticipationDay, locale: Locale) {
  const text = day.note[locale];
  const link = day.noteLink;
  const word = link?.word[locale];
  const i = word ? text.indexOf(word) : -1;
  if (!link || !word || i === -1) return text;
  return (
    <>
      {text.slice(0, i)}
      <a className="context-link" href={link.href} target="_blank" rel="noreferrer">
        {word}
      </a>
      {text.slice(i + word.length)}
    </>
  );
}

/** Every day's peak on a log scale, as on the Pulsi chart, with this day marked. */
function Spark({ day, caption }: { day: ParticipationDay; caption: string }) {
  const width = 640;
  const height = 120;
  const pad = 8;
  const span = participation.length - 1;
  const peaks = participation.filter(isMeasured).map((d) => d.peak);
  const low = Math.log10(Math.min(...peaks));
  const high = Math.log10(Math.max(...peaks));
  const x = (index: number) => (index / span) * width;
  const y = (peak: number) => height - pad - ((Math.log10(peak) - low) / (high - low)) * (height - 2 * pad);
  // Days without a figure break the line, so they show as gaps.
  const runs: [number, number][][] = [[]];
  participation.forEach((d, index) => {
    if (d.peak === null) runs.push([]);
    else runs[runs.length - 1].push([x(index), y(d.peak)]);
  });
  const at = x(participation.indexOf(day));
  return (
    <figure className="night-spark">
      <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
        <line x1={at} x2={at} y1={0} y2={height} />
        {runs
          .filter((run) => run.length)
          .map((run) =>
            run.length > 1 ? (
              <polyline key={run[0][0]} points={run.map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(" ")} />
            ) : (
              <circle key={run[0][0]} className="night-spark-lone" cx={run[0][0]} cy={run[0][1]} r={1.5} />
            ),
          )}
        {day.peak !== null && <circle className="night-spark-day" cx={at} cy={y(day.peak)} r={5} />}
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/** The note says what happened, which is what people search for; early one-line notes get the figure too. */
function description(day: ParticipationDay, locale: Locale) {
  const note = day.note[locale];
  if (note.length > 220) {
    // End on a whole sentence, so a cut never drops a qualifier like "since 28 November".
    const end = note.lastIndexOf(". ", 219);
    return end > 80 ? note.slice(0, end + 1) : `${note.slice(0, note.lastIndexOf(" ", 217))}…`;
  }
  return isMeasured(day) && note.length < 120 ? `${note} ${lead(day, locale).text}` : note;
}

export function nightMetadata(date: string, locale: Locale): Metadata {
  const day = dayByDate(date);
  if (!day) return {};
  const when = formatDate(date, locale);
  // A key moment's name leads the title, unless it already is the date ("The 31 October protest").
  const label = participationEvents.find((e) => e.day === day.day)?.label[locale] ?? null;
  const named = label && !label.includes(when.replace(/ \d{4}$/, "")) ? label : null;
  return pageMetadata({
    locale,
    path: `/pulsi/${date}`,
    title: COPY[locale].metaTitle(when, named, isMeasured(day)),
    description: description(day, locale),
  });
}

/** One protest day: its figures, how it compares with the rest, and its note. */
export function NightPage({ date, locale }: { date: string; locale: Locale }) {
  const day = dayByDate(date);
  if (!day) notFound();
  const t = COPY[locale];
  const index = participation.indexOf(day);
  const prev = participation[index - 1];
  const next = participation[index + 1];
  const marker = participationEvents.find((e) => e.day === day.day);
  const name = WEEKDAYS[locale][weekday(day.date)];
  const when = [name[0].toUpperCase() + name.slice(1), marker?.label[locale]].filter(Boolean).join(" · ");
  const measured = isMeasured(day) ? { day, ...lead(day, locale) } : null;
  const stream = day.source.includes("youtube.com") || day.source.includes("youtu.be");

  return (
    <div className="site-shell contact-shell">
      <SiteHeader
        locale={locale}
        altLangHref={dayPath(date, locale === "sq" ? "en" : "sq")}
        placement="night_header"
      />

      <main className="section contact-band">
        <div className="section-inner privacy-inner">
          <div className="section-heading">
            <p className="kicker">{t.kicker(day.day)}</p>
            {/* A no-break space keeps the day with its month in the large heading. */}
            <h1>{t.heading(formatDate(date, locale).replace(" ", "\u00a0"))}</h1>
            <p className="night-when">{when}</p>
            {measured && <p>{measured.text}</p>}
          </div>

          <dl className="night-stats">
            <div>
              <dt>{t.peak}</dt>
              <dd>{measured ? measured.day.peak.toFixed(1) : t.noFigure}</dd>
            </div>
            {measured && (
              <>
                <div>
                  <dt>{t.mean}</dt>
                  <dd>{measured.day.mean.toFixed(1)}</dd>
                </div>
                <div>
                  <dt>{t.median}</dt>
                  <dd>{measured.day.median.toFixed(1)}</dd>
                </div>
                <div>
                  <dt>{t.rank}</dt>
                  <dd>{t.rankValue(measured.standing.rank, measured.standing.total)}</dd>
                </div>
              </>
            )}
          </dl>
          <p className="night-scale">
            {t.scale}{" "}
            <Link className="context-link" href={t.methodHref}>
              {t.how}
            </Link>
          </p>

          <Spark day={day} caption={t.spark} />

          <section className="privacy-section">
            <h2>{t.what}</h2>
            <p>{noteText(day, locale)}</p>
            <p>
              <a className="context-link" href={day.source} target="_blank" rel="noreferrer">
                {stream ? t.stream : t.report} ↗
              </a>
            </p>
            {day.moreSources && (
              <p>
                {t.moreSources}{" "}
                {day.moreSources.map((s, i) => (
                  <span key={s.url}>
                    {i > 0 && " · "}
                    <a className="context-link" href={s.url} target="_blank" rel="noreferrer">
                      {s.label} ↗
                    </a>
                  </span>
                ))}
              </p>
            )}
            <p>
              {/* FlamingoBot opens the chat for links to #flamingo-bot. */}
              <a className="context-link" href="#flamingo-bot">
                {t.ask}
              </a>
            </p>
          </section>

          <nav className="night-nav">
            {prev ? (
              <Link className="context-link" href={dayPath(prev.date, locale)}>
                ← {t.day(prev.day)} · {formatDate(prev.date, locale)}
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link className="context-link" href={dayPath(next.date, locale)}>
                {t.day(next.day)} · {formatDate(next.date, locale)} →
              </Link>
            )}
          </nav>

          <Link className="button button-primary privacy-contact" href={t.trackerHref}>
            <Activity aria-hidden="true" size={18} />
            {t.all}
          </Link>
        </div>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
