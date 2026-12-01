import { content, type Locale } from "@/lib/content";

export const FLAMINGO_SITE_URL = "https://www.flamingorevolution.eu/";

/** Labels of the frame around every page: header, footer, theme and skip link. */
export const chromeContent: Record<
  Locale,
  {
    skip: string;
    home: string;
    about: string;
    protests: string;
    projects: string;
    protestsAbroad: string;
    shirts: string;
    method: string;
    theme: string;
    menuLabel: string;
    externalNote: string;
    join: string;
    logoAlt: string;
    sister: string;
    footerText: string;
    /** one line under each project in the menu */
    menu: Record<ProjectId, string>;
    projectsTitle: string;
    numbers: string;
    boardLabel: string;
    countries: string;
    days: string;
    cities: string;
    demands: string;
    onThisPage: string;
  }
> = {
  sq: {
    skip: "Kalo te përmbajtja",
    home: "Ballina",
    about: "Rreth nesh",
    protests: "Protestat",
    projects: "Projektet",
    shirts: "Bluzat",
    method: "Metodologjia",
    theme: "Ndërro temën",
    menuLabel: "Menuja kryesore",
    externalNote: "(hapet në një faqe tjetër)",
    join: "Bashkohu",
    logoAlt: "Flamingo Diaspora",
    sister: "Revolucioni Flamingo",
    footerText: "Diaspora shqiptare në Revolucionin Flamingo. Paqësisht, vetëm nën flamurin shqiptar.",
    menu: {
      map: "Protestat në Shqipëri dhe në botë",
      tracker: "Pjesëmarrja, ditë pas dite",
      scandals: "Dosjet e qeverisjes, me burime",
      safety: "Përgatitja dhe të drejtat e tua",
      shirts: "Nga marshimet e verës",
    },
    projectsTitle: "Ndiq, mëso, përgatitu.",
    numbers: "Numrat",
    boardLabel: "Diaspora në shifra",
    countries: "shtete",
    days: "ditë në shesh",
    protestsAbroad: "protesta jashtë Shqipërisë",
    cities: "qytete",
    demands: "Kërkesat",
    onThisPage: "Në këtë faqe",
  },
  en: {
    skip: "Skip to content",
    home: "Home",
    about: "About us",
    protests: "Protests",
    projects: "Projects",
    shirts: "Shirts",
    method: "Methodology",
    theme: "Switch theme",
    menuLabel: "Main menu",
    externalNote: "(opens another site)",
    join: "Join",
    logoAlt: "Flamingo Diaspora",
    sister: "Flamingo Revolution",
    footerText: "The Albanian diaspora in the Flamingo Revolution. Peacefully, under the Albanian flag alone.",
    menu: {
      map: "Protests in Albania and worldwide",
      tracker: "Turnout, day by day",
      scandals: "Government case files, with sources",
      safety: "Preparation and your rights",
      shirts: "From the summer marches",
    },
    projectsTitle: "Follow, learn, prepare.",
    numbers: "Numbers",
    boardLabel: "The diaspora in numbers",
    countries: "countries",
    days: "days in the square",
    protestsAbroad: "protests outside Albania",
    cities: "cities",
    demands: "Demands",
    onThisPage: "On this page",
  },
};

/** Every page of the site in one locale, for the header and the footer. */
export function siteLinks(locale: Locale) {
  const t = content[locale];
  const prefix = locale === "sq" ? "" : "/en";
  const home = prefix || "/";
  return {
    home,
    about: `${prefix}/rreth-nesh`,
    pledge: `${home}#pledge`,
    history: t.marchPage.href,
    demands: `${home}#context`,
    tracker: t.trackerTeaser.href,
    method: `${prefix}/pulsi/metodologjia`,
    map: t.mapTeaser.href,
    scandals: t.scandalsTeaser.href,
    shirts: t.shirtsTeaser.href,
    safety: `${prefix}/siguria`,
  };
}

export type ProjectId = "tracker" | "map" | "scandals" | "safety" | "shirts";

/** The pages under "Projektet" in the menu and the footer. */
export function projectLinks(locale: Locale): Array<{ id: ProjectId; href: string; label: string }> {
  const t = content[locale];
  const links = siteLinks(locale);
  return [
    { id: "tracker", href: links.tracker, label: t.nav.tracker },
    { id: "map", href: links.map, label: t.mapTeaser.kicker },
    { id: "scandals", href: links.scandals, label: t.nav.scandals },
    { id: "safety", href: links.safety, label: t.nav.safety },
    { id: "shirts", href: links.shirts, label: chromeContent[locale].shirts },
  ];
}
