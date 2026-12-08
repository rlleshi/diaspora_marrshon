import { content, type Locale } from "@/lib/content";

/** Homepage "Projektet": one card per project. */
export function projectCards(locale: Locale) {
  const t = content[locale];
  const prefix = locale === "sq" ? "" : "/en";
  const c = projectsContent[locale];
  return [
    { href: `${prefix}/te-folurit`, title: c.speechTitle, body: c.speech, image: { src: "/projects/te-folurit-card.jpg", width: 960, height: 720 } },
    { href: t.trackerTeaser.href, title: t.nav.tracker, body: c.tracker, image: { src: "/projects/pulsi-card.jpg", width: 960, height: 583 } },
    { href: "#flamingo-bot", title: c.botTitle, body: c.bot, image: { src: "/projects/pyet-flamingon-card.jpg", width: 960, height: 720 } },
    { href: t.mapTeaser.href, title: t.mapTeaser.kicker, body: c.map, image: { src: "/map/flamingo-map-preview.jpg", width: 1280, height: 550 } },
    { href: t.scandalsTeaser.href, title: t.nav.scandals, body: c.scandals, image: { src: "/projects/skandalet-card.jpg", width: 960, height: 720 } },
    { href: `${prefix}/siguria`, title: t.nav.safety, body: c.safety, image: { src: "/projects/siguria-topics.jpg", width: 690, height: 517 } },
    { href: t.shirtsTeaser.href, title: c.shirtsTitle, body: c.shirts, image: { src: "/shirts/white-germany.jpg", width: 256, height: 488, contain: true } },
  ];
}

export const projectsContent: Record<
  Locale,
  {
    kicker: string;
    title: string;
    tracker: string;
    map: string;
    scandals: string;
    safety: string;
    shirtsTitle: string;
    shirts: string;
    speechTitle: string;
    speech: string;
    botTitle: string;
    bot: string;
    slider: { prev: string; next: string; goTo: string };
  }
> = {
  sq: {
    kicker: "Projektet",
    title: "Ndiq, mëso, përgatitu.",
    tracker: "Pjesëmarrja, ditë pas dite",
    map: "Protestat në Shqipëri dhe në botë",
    scandals: "Dosjet e qeverisjes, me burime",
    safety: "Përgatitja dhe të drejtat e tua",
    shirtsTitle: "Bluzat",
    shirts: "Nga marshimet e verës",
    speechTitle: "Njohja e të folurit shqip",
    speech: "Një model open-source që e kthen të folurin shqip në tekst",
    botTitle: "Pyet Flamingon",
    bot: "U përgjigjet pyetjeve të thella për protestat, me koston e dy birrave në muaj. Sipas opozitës, Diella kushtoi 4 milionë euro; qeveria nuk e ka bërë publike shifrën.",
    slider: { prev: "Rrëshqit majtas", next: "Rrëshqit djathtas", goTo: "Shko te" },
  },
  en: {
    kicker: "Projects",
    title: "Follow, learn, prepare.",
    tracker: "Turnout, day by day",
    map: "Protests in Albania and worldwide",
    scandals: "Government case files, with sources",
    safety: "Preparation and your rights",
    shirtsTitle: "Shirts",
    shirts: "From the summer marches",
    speechTitle: "Albanian speech recognition",
    speech: "An open-source model that turns spoken Albanian into text",
    botTitle: "Ask Flamingo",
    bot: "Answers in-depth questions about the protests, for the price of a couple of beers a month. The opposition says Diella cost €4 million; the government hasn't disclosed the figure.",
    slider: { prev: "Scroll left", next: "Scroll right", goTo: "Go to" },
  },
};
