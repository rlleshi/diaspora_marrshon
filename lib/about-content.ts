import type { Locale } from "@/lib/content";
import { FLAMINGO_SITE_URL } from "@/lib/chrome-content";
import { FLAMINGO_MAP_REPO_URL } from "@/lib/map-content";
import { PULSI_CODE_URL } from "@/lib/methodology-content";

/**
 * The connecting copy of /rreth-nesh. The mission, the principle and the
 * rules come from lib/content.ts. Every statement here repeats something
 * the site already says elsewhere (privacy, method and dossier pages): add no claim
 * about people, partners or money that is not stated there too.
 */
export type AboutContent = {
  lead: string;
  contactCta: string;
  who: {
    kicker: string;
    title: string;
    paragraphs: string[];
    listTitle: string;
    pauseLabel: string;
    playLabel: string;
    /** the trades of emigration at large, not a count or a survey of our volunteers */
    professions: string[];
  };
  mission: { kicker: string; title: string };
  principle: { title: string };
  rules: { kicker: string };
  transparency: { kicker: string; title: string; body: string; links: Array<{ href: string; label: string }> };
  sources: { body: string; items: Array<{ href: string; name: string; role: string }> };
};

export const aboutContent: Record<Locale, AboutContent> = {
  sq: {
    lead: "Kush jemi, çfarë kërkojmë dhe si punojmë.",
    contactCta: "Na shkruaj",
    who: {
      kicker: "Kush jemi",
      title: "Ata që ikën",
      paragraphs: [
        "Jemi shqiptarë që u larguam nga vendi dhe sot jetojmë e punojmë në qytete të ndryshme të botës. Jemi vullnetarë: na bashkon protesta në qytetet ku jetojmë, ndihma për sheshin dhe zëri ynë jashtë vendit.",
      ],
      listTitle: "Shqipëria humbi:",
      pauseLabel: "Ndalo lëvizjen",
      playLabel: "Vazhdo lëvizjen",
      professions: [
        "Infermierë", "Mjekë", "Mësues", "Inxhinierë", "Punëtorë ndërtimi", "Programues", "Studentë", "Kuzhinierë",
        "Shoferë", "Kërkues shkencorë", "Kujdestarë të moshuarish", "Elektricistë", "Kamerierë", "Arkitektë", "Farmacistë", "Hidraulikë",
        "Pedagogë", "Pastrues", "Avokatë", "Dentistë", "Mekanikë", "Ekonomistë", "Bujq", "Artistë",
        "Fizioterapistë", "Bukëpjekës", "Saldatorë", "Muzikantë", "Edukatorë", "Laborantë", "Gazetarë", "Rrobaqepës",
        "Përkthyes", "Marangozë", "Punonjës socialë", "Berberë", "Magazinierë", "Psikologë", "Sipërmarrës", "Sportistë",
      ],
    },
    mission: { kicker: "Misioni", title: "Çfarë kërkojmë" },
    principle: { title: "Mbi çfarë qëndrojmë" },
    rules: { kicker: "Rregullat" },
    transparency: {
      kicker: "Transparenca",
      title: "Si punojmë",
      body: "Flamingo Revolution Diaspora është një faqe vullnetare dhe jofitimprurëse. Metoda, të dhënat dhe burimet e saj janë të hapura për këdo që do t'i kontrollojë.",
      links: [
        { href: "/pulsi/metodologjia", label: "Si numëron Pulsi" },
        { href: PULSI_CODE_URL, label: "Kodi dhe metodologjia (GitHub)" },
        { href: "/liste_vuajtjesh", label: "Dosjet dhe burimet" },
        { href: "/privacy", label: "Privatësia" },
      ],
    },
    sources: {
      body: "Mbështetemi në punën e projekteve dhe mediave të tjera. Përmendja e tyre këtu nuk do të thotë se ato e mbështesin këtë faqe.",
      items: [
        { href: FLAMINGO_SITE_URL, name: "Flamingo Revolution", role: "Faqja simotër, me nismat e tjera" },
        { href: FLAMINGO_MAP_REPO_URL, name: "Flamingo Map", role: "Harta vullnetare e protestave" },
        { href: "/pulsi/metodologjia", name: "News24", role: "Transmetimet live nga të cilat numëron Pulsi" },
        { href: "/liste_vuajtjesh", name: "Citizens.al dhe Reporter.al", role: "Gazetaria investigative pas dosjeve" },
      ],
    },
  },
  en: {
    lead: "Who we are, what we ask for and how we work.",
    contactCta: "Write to us",
    who: {
      kicker: "Who we are",
      title: "The ones who left",
      paragraphs: [
        "We are Albanians who left the country and now live and work in cities around the world. We are volunteers: what brings us together are the protests in the cities where we live, the help for the square and our voice abroad.",
      ],
      listTitle: "Albania lost its:",
      pauseLabel: "Pause",
      playLabel: "Play",
      professions: [
        "Nurses", "Doctors", "Teachers", "Engineers", "Builders", "Programmers", "Students", "Cooks",
        "Drivers", "Researchers", "Carers", "Electricians", "Waiters", "Architects", "Pharmacists", "Plumbers",
        "Lecturers", "Cleaners", "Lawyers", "Dentists", "Mechanics", "Economists", "Farmers", "Artists",
        "Physiotherapists", "Bakers", "Welders", "Musicians", "Nursery teachers", "Lab technicians", "Journalists", "Tailors",
        "Translators", "Carpenters", "Social workers", "Barbers", "Warehouse workers", "Psychologists", "Entrepreneurs", "Athletes",
      ],
    },
    mission: { kicker: "Mission", title: "What we ask for" },
    principle: { title: "What we stand on" },
    rules: { kicker: "Ground rules" },
    transparency: {
      kicker: "Transparency",
      title: "How we work",
      body: "Flamingo Revolution Diaspora is a volunteer, non-commercial site. Its method, data and sources are open to anyone who wants to check them.",
      links: [
        { href: "/en/pulsi/metodologjia", label: "How Pulsi counts" },
        { href: PULSI_CODE_URL, label: "Code and method (GitHub)" },
        { href: "/en/liste_vuajtjesh", label: "The case files and sources" },
        { href: "/en/privacy", label: "Privacy" },
      ],
    },
    sources: {
      body: "We build on the work of other projects and media. Naming them here does not mean they endorse this site.",
      items: [
        { href: FLAMINGO_SITE_URL, name: "Flamingo Revolution", role: "The sister site, with the other initiatives" },
        { href: FLAMINGO_MAP_REPO_URL, name: "Flamingo Map", role: "The volunteer protest map" },
        { href: "/en/pulsi/metodologjia", name: "News24", role: "The livestreams Pulsi counts from" },
        { href: "/en/liste_vuajtjesh", name: "Citizens.al and Reporter.al", role: "The investigative journalism behind the case files" },
      ],
    },
  },
};
