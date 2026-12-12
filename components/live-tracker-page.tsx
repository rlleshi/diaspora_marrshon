import Link from "next/link";
import { Activity, ArrowDown } from "lucide-react";
import type { Locale } from "@/lib/content";
import {
  ParticipationChart,
  type ChartLabels,
} from "@/components/participation/ParticipationChart";
import { DayLog } from "@/components/participation/DayLog";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { isMeasured, participation } from "@/data/participation";
import { pulsiDatasetJsonLd } from "@/lib/metadata";
import { methodologyLinks, methodologyPageContent } from "@/lib/methodology-content";

const COPY: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    liveLabel: string;
    intro: { before: string; link: string; href: string; after: string };
    /** plain reading of the chart for someone landing here first */
    explainer: string;
    methodology: string;
    /** one line under the intro: since when and where, how it is measured, a jump to
     *  the method, and a link to the homepage mission for readers new to the protest */
    facts: { since: string; method: string; how: string; about: string; aboutHref: string };
    disclaimer: string;
    labels: ChartLabels;
  }
> = {
  sq: {
    eyebrow: "Pulsi i protestës për Shqipërinë e re",
    title: "193 ditë në shesh për një mjekërrosh bardhërosh",
    liveLabel: "Live",
    intro: {
      before:
        "Nga mbrojtja e Zvërnecit tek një lëvizje e përditshme për krijimin e një Shqipërie të re, që i futet rrugës së ",
      link: "zhvillimit të përshpejtuar",
      href: "https://www.youtube.com/watch?v=XF3nEmKziWU",
      after: ".",
    },
    explainer:
      "Grafiku tregon madhësinë e turmës çdo natë. 100 është nata më e madhe (20 qershor) dhe netët e tjera maten në raport me të.",
    methodology:
      "Indeks i pjesëmarrjes së vlerësuar, i normalizuar: 100 = dita më e madhe (20 qershor). Tubimet më të mëdha (6 qershor, 20 qershor dhe 4 korrik) janë ankoruar me vlerësime gjeometrike në terren; ditët e tjera pasqyrojnë intensitetin e dukshëm në kamerat e News24, të analizuar me një model numërimi turme.",
    facts: {
      since: "Çdo natë në Tiranë që nga 31 maji",
      method: "vlerësim me AI nga transmetimet live",
      how: "Si llogaritet",
      about: "Rreth protestës",
      aboutHref: "/#mission",
    },
    disclaimer:
      "Shënim: shifrat nuk mund të jenë plotësisht të sakta, për shkak të kufizimeve të kamerave gjatë transmetimit si dhe saktësisë së modeleve të inteligjencës artificiale.",
    labels: {
      peakValue: "100",
      peakUnit: "indeks",
      legendPeak: "Piku ditor",
      legendMean: "Mesatarja e ditës",
      axisDay: "Dita",
      axisIndex: "Indeksi i turmës",
      tooltipPeak: "Pik",
      tooltipPeakUnit: "pikë indeksi",
      tooltipMean: "Mesatare:",
      tooltipMedian: "Mediane:",
      tooltipSource: "Shiko transmetimin",
      tooltipSourceReport: "Shiko kronikën",
      noData: "Pa shifra për këtë ditë",
      close: "Mbyll",
      replay: "Rishfaq",
      saturday: "e shtunë",
      ariaSummary:
        "Indeksi i pjesëmarrjes në protesta përgjatë 193 ditëve, me kulmin në ditën e 21-të (20 qershor 2026).",
      rangeLabel: "Periudha",
      rangeAll: "Të gjitha ditët",
      rangeLastLong: "60 ditët e fundit",
      rangeLast14: "14 ditët e fundit",
      monthsTitle: "Sipas muajit",
      weeksTitle: "Sipas javës",
      weeksHint:
        "Kliko një javë për ta hapur ditë pas dite; boshti rillogaritet sipas periudhës së zgjedhur.",
      weekShort: "Java",
      weekPeakLabel: "Piku i javës",
      weekAvgLabel: "Mesatarja e javës",
      momentsTitle: "Momentet kyçe",
      momentsAll: "Shfaq të {n} momentet",
      momentsFewer: "Shfaq më pak",
      viewLabel: "Pamja e grafikut",
      viewLog: "Logaritmike",
      viewLinear: "Lineare",
      viewCalendar: "Kalendar",
      viewLogHint:
        "Tregon si krahasohet çdo natë me netët përreth: çdo hap lart në bosht është një shumëfish, ndaj netët e qeta lexohen po aq qartë sa dita më e madhe.",
      viewLinearHint:
        "Tregon sa e madhe ishte çdo natë krahasuar me 20 qershorin: lartësitë janë në përpjesëtim të drejtë, ndaj 100 qëndron dhjetë herë më lart se 10.",
      viewCalendarHintWide:
        "Një katror për çdo natë, një kolonë për çdo javë proteste, të shtunat në rreshtin e fundit.",
      viewCalendarHintNarrow:
        "Një katror për çdo natë, një rresht për çdo javë proteste, të shtunat në kolonën e fundit.",
      calendarLegend: "Indeksi i turmës",
      calendarLegendNote:
        "Hapat janë të pabarabartë me qëllim: {below} nga {total} net janë nën 10.",
      viewDots: "Pika",
      viewDotsHintWide:
        "Një pikë për çdo natë, një kolonë për çdo javë proteste. Sa më e madhe pika, aq më e madhe turma.",
      viewDotsHintNarrow:
        "Një pikë për çdo natë, një rresht për çdo javë proteste. Sa më e madhe pika, aq më e madhe turma.",
      dotsLegendNote:
        "Sipërfaqja e pikës është në përpjesëtim të drejtë me indeksin: 100 zë dhjetë herë më shumë vend se 10.",
      dotsTitleLead: "{n} net pa asnjë pushim.",
      dotsTitleRest: "Turmat e mëdha erdhën në qershor; protesta nuk u ndal kurrë.",
      howLineWide:
        "Lëviz mbi një ditë për detaje dhe kliko për ta fiksuar; zgjidh një periudhë ose një javë më poshtë për ta parë nga afër.",
      howLineNarrow:
        "Prek ose rrëshqit gishtin përgjatë grafikut për detajet e një dite; zgjidh një periudhë ose një javë më poshtë për ta parë nga afër.",
      howCalWide: "Lëviz mbi një natë për historinë e saj dhe kliko për ta fiksuar.",
      howCalNarrow: "Prek një natë për historinë e saj.",
    },
  },
  en: {
    eyebrow: "Protest pulse for a new Albania",
    title: "193 days in the square for a grey-bearded Rama",
    liveLabel: "Live",
    intro: {
      before:
        "From defending Zvërnec to a daily movement for the creation of a new Albania that sets out on the path of ",
      link: "accelerated development",
      href: "https://www.youtube.com/watch?v=XF3nEmKziWU",
      after: ".",
    },
    explainer:
      "The chart shows the size of the crowd each night. 100 is the biggest night (20 June) and every other night is measured against it.",
    methodology:
      "An estimated participation index, normalized so 100 = the largest day (20 June). The largest gatherings (6 June, 20 June and 4 July) are anchored to on-the-ground geometry estimates; other days reflect camera-visible intensity from News24 livestreams, analyzed with a crowd-counting model.",
    facts: {
      since: "Every night in Tirana since 31 May",
      method: "AI estimate from livestreams",
      how: "How it's counted",
      about: "About the protest",
      aboutHref: "/en#mission",
    },
    disclaimer:
      "Note: the numbers cannot be fully accurate due to camera limitations during the livestream and the accuracy of machine-learning models.",
    labels: {
      peakValue: "100",
      peakUnit: "index",
      legendPeak: "Daily peak",
      legendMean: "Daily average",
      axisDay: "Day",
      axisIndex: "Crowd index",
      tooltipPeak: "Peak",
      tooltipPeakUnit: "index points",
      tooltipMean: "Mean:",
      tooltipMedian: "Median:",
      tooltipSource: "Watch the broadcast",
      tooltipSourceReport: "Read the coverage",
      noData: "No figures for this day",
      close: "Close",
      replay: "Replay",
      saturday: "Saturday",
      ariaSummary:
        "Protest participation index across 193 days, peaking on day 21 (20 June 2026).",
      rangeLabel: "Range",
      rangeAll: "All days",
      rangeLastLong: "Last 60 days",
      rangeLast14: "Last 14 days",
      monthsTitle: "By month",
      weeksTitle: "By week",
      weeksHint:
        "Click a week to open it day by day; the axis rescales to the selected range.",
      weekShort: "Week",
      weekPeakLabel: "Week peak",
      weekAvgLabel: "Week average",
      momentsTitle: "Key moments",
      momentsAll: "Show all {n} moments",
      momentsFewer: "Show fewer",
      viewLabel: "Chart view",
      viewLog: "Log scale",
      viewLinear: "Linear",
      viewCalendar: "Calendar",
      viewLogHint:
        "Shows how each night compares with the nights around it: each step up the axis is a multiple, so quiet nights stay as readable as the biggest day.",
      viewLinearHint:
        "Shows how big each night was next to 20 June: heights are proportional, so 100 sits ten times higher than 10.",
      viewCalendarHintWide:
        "One square per night, one column per protest week, Saturdays along the bottom row.",
      viewCalendarHintNarrow:
        "One square per night, one row per protest week, Saturdays in the last column.",
      calendarLegend: "Crowd index",
      calendarLegendNote: "Uneven steps on purpose: {below} of {total} nights sit below 10.",
      viewDots: "Dots",
      viewDotsHintWide:
        "One dot per night, one column per protest week. The bigger the dot, the bigger the crowd.",
      viewDotsHintNarrow:
        "One dot per night, one row per protest week. The bigger the dot, the bigger the crowd.",
      dotsLegendNote: "Dot area is proportional to the index: 100 takes up ten times the space of 10.",
      dotsTitleLead: "{n} nights, none missed.",
      dotsTitleRest: "The big crowds came in June; the protest never stopped.",
      howLineWide:
        "Hover a day for detail and click to pin it; pick a range or a week below to zoom in.",
      howLineNarrow:
        "Tap or slide along the chart for a day's detail; pick a range or a week below to zoom in.",
      howCalWide: "Hover a night for its story and click to pin it.",
      howCalNarrow: "Tap a night for its story.",
    },
  },
};

export function LiveTrackerPage({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const corrections = methodologyPageContent[locale].corrections;

  const dataset = pulsiDatasetJsonLd(
    locale,
    participation.length,
    participation.filter(isMeasured).length,
    participation[0].date,
    participation[participation.length - 1].date,
  );

  return (
    <div className="site-shell tracker-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dataset) }}
      />
      <SiteHeader
        locale={locale}
        altLangHref={locale === "sq" ? "/en/pulsi" : "/pulsi"}
        placement="tracker_header"
        current="tracker"
      />

      <main>
        <section className="section tracker-band" id="participation">
          <div className="section-inner">
            <div className="section-heading">
              <p className="kicker">{t.eyebrow}</p>
              <h1 className="tracker-title">
                {t.title}
                <span className="tracker-live">
                  <span className="tracker-live-dot" aria-hidden="true" />
                  {t.liveLabel}
                </span>
              </h1>
              <p className="participation-caption">
                {t.intro.before}
                <a
                  className="context-link"
                  href={t.intro.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.intro.link}
                </a>
                {t.intro.after}
              </p>
              <p className="tracker-explainer">{t.explainer}</p>
              <p className="tracker-facts">
                {t.facts.since}
                <span aria-hidden="true"> · </span>
                {t.facts.method}
                <span aria-hidden="true"> · </span>
                <a className="context-link tracker-facts-how" href="#method">
                  {t.facts.how}
                  <ArrowDown aria-hidden="true" size={14} />
                </a>
                <span aria-hidden="true"> · </span>
                <Link className="context-link" href={t.facts.aboutHref}>
                  {t.facts.about}
                </Link>
              </p>
            </div>
            <figure className="participation-figure">
              <ParticipationChart locale={locale} labels={t.labels} />
              <figcaption className="participation-method" id="method">
                <Activity aria-hidden="true" size={15} />
                <span>{t.methodology}</span>
                <span className="participation-disclaimer">{t.disclaimer}</span>
                <span className="participation-corrections">
                  {corrections.before}
                  <a className="context-link" href={corrections.href}>
                    {corrections.link}
                  </a>
                  {corrections.after}
                </span>
                <span className="participation-links">
                  {methodologyLinks[locale].map((link) => (
                    <a className="context-link" href={link.href} key={link.href}>
                      {link.label}
                    </a>
                  ))}
                </span>
              </figcaption>
            </figure>
            <DayLog locale={locale} />
          </div>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
