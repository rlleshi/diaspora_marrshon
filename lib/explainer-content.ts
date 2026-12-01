import type { Locale } from "@/lib/content";

/**
 * The homepage section for readers who know nothing about the protests. The facts come
 * from flamingorevolution.eu (its homepage and /protestat) and, from 31 May on, from
 * this site's own day notes in data/participation.ts. Where the two differ (the biggest
 * day), Pulsi's date and estimate are used.
 */
export type Source = { name: string; href: string };

export type ExplainerContent = {
  heroLead: string;
  heroCta: string;
  kicker: string;
  title: string;
  intro: string;
  /** the homepage cards, in order; photo is an index in explainerPhotos */
  questions: Array<{ title: string; body: string; photo: number; source?: Source }>;
  /** one line of alt text per photo, for explainerPhotos in the same order */
  photoAlts: string[];
  /** caption of each galleryPhotos entry, in place of alt text */
  gallery: { title: string; captions: string[] };
  slider: { questions: string; prev: string; next: string; goTo: string };
  photosLabel: string;
  photosNote: string;
  survey: { title: string; stats: Array<{ value: string; label: string }>; note: string };
  timelineTitle: string;
  /** the days from 31 May on also link to their note on /pulsi; the ones before it, the background, need a source */
  timeline: Array<{ date: string; iso: string; title: string; body: string; source?: Source }>;
  sourceLabel: string;
  /** the link at the foot of a card, with the outlet's name in place of {name} */
  readMore: string;
  links: { demands: string; tracker: string; sister: string };
};

export const SISTER_PROTESTS_URL = "https://www.flamingorevolution.eu/protestat/";

/**
 * One photo per question, all from Wikimedia Commons, resized. Citizens.al's terms forbid
 * reusing its images without permission, so its reporting is linked and its photos are not.
 */
export const explainerPhotos = [
  { src: "/explainer/zvernec.jpg", width: 960, height: 540, author: "Arbenllapashtica", license: "CC BY 4.0", licenseHref: "https://creativecommons.org/licenses/by/4.0/", href: "https://commons.wikimedia.org/wiki/File:Zv%C3%ABrneci_-_Vlor%C3%AB_(3).jpg" },
  { src: "/explainer/flamingos.jpg", width: 960, height: 640, author: "Arbenllapashtica", license: "CC BY 4.0", licenseHref: "https://creativecommons.org/licenses/by/4.0/", href: "https://commons.wikimedia.org/wiki/File:Laguna_e_Nart%C3%ABs_-_Vlor%C3%AB_(18).jpg" },
  { src: "/explainer/drawing.jpg", width: 960, height: 640, author: "Albinfo", license: "CC BY 4.0", licenseHref: "https://creativecommons.org/licenses/by/4.0/", href: "https://commons.wikimedia.org/wiki/File:Flamingo_Revolution_Tirana_Protest_nr14_June_13_2026_55.jpg" },
  { src: "/explainer/flamingo-sign.jpg", width: 960, height: 640, author: "Albinfo", license: "CC BY 4.0", licenseHref: "https://creativecommons.org/licenses/by/4.0/", href: "https://commons.wikimedia.org/wiki/File:Flamingo_Revolution_Tirana_Protest_nr14_June_13_2026_35.jpg" },
  { src: "/explainer/march.jpg", width: 960, height: 640, author: "Albinfo", license: "CC BY 4.0", licenseHref: "https://creativecommons.org/licenses/by/4.0/", href: "https://commons.wikimedia.org/wiki/File:Flamingo_Revolution_Tirana_Protest_nr15_June_14_2026_09.jpg" },
  { src: "/explainer/october.jpg", width: 960, height: 540, author: "Vyolltsa", license: "CC0", licenseHref: "https://creativecommons.org/publicdomain/zero/1.0/", href: "https://commons.wikimedia.org/wiki/File:Street_protest_in_Tirana,_Albania,_2026..jpg" },
  { src: "/explainer/not-for-sale.jpg", width: 960, height: 720, author: "Albinfo", license: "CC BY 4.0", licenseHref: "https://creativecommons.org/licenses/by/4.0/", href: "https://commons.wikimedia.org/wiki/File:Zurich_2026-07-11_Albanian_Protest_5666.jpg" },
  { src: "/explainer/repeal.jpg", width: 960, height: 720, author: "Albinfo", license: "CC BY 4.0", licenseHref: "https://creativecommons.org/licenses/by/4.0/", href: "https://commons.wikimedia.org/wiki/File:Zurich_2026-07-11_Albanian_Protest_5651.jpg" },
  { src: "/explainer/barricade.jpg", width: 960, height: 720, author: "Vyolltsa", license: "CC0", licenseHref: "https://creativecommons.org/publicdomain/zero/1.0/", href: "https://commons.wikimedia.org/wiki/File:Protests_in_Tirana,_Albania,_2026.jpg" },
  { src: "/explainer/berlin.jpg", width: 960, height: 720, author: "Roy Zuo", license: "CC BY-SA 4.0", licenseHref: "https://creativecommons.org/licenses/by-sa/4.0/", href: "https://commons.wikimedia.org/wiki/File:(20260621_164613782_HDR)_Flamingo_Revolution_Berlin.jpg" },
  { src: "/explainer/zurich.jpg", width: 960, height: 720, author: "Albinfo", license: "CC BY 4.0", licenseHref: "https://creativecommons.org/licenses/by/4.0/", href: "https://commons.wikimedia.org/wiki/File:Zurich_2026-07-11_Albanian_Protest_5653.jpg" },
  { src: "/explainer/skanderbeg-night.jpg", width: 960, height: 720, author: "Vyolltsa", license: "CC0", licenseHref: "https://creativecommons.org/publicdomain/zero/1.0/", href: "https://commons.wikimedia.org/wiki/File:Protest_at_Skanderbeg_Square_in_Tirana,_Albania.jpg" },
];

/** The photo slider; captions are in `gallery`, in the same order. */
export const galleryPhotos = [
  { src: "/explainer/revolution-sign.jpg", width: 960, height: 720, author: "Albinfo", license: "CC BY 4.0", licenseHref: "https://creativecommons.org/licenses/by/4.0/", href: "https://commons.wikimedia.org/wiki/File:Flamingo_Revolution_Tirana_Protest_nr15_June_14_2026_23.jpg" },
  { src: "/explainer/inflatable.jpg", width: 960, height: 720, author: "Terfili", license: "CC BY 4.0", licenseHref: "https://creativecommons.org/licenses/by/4.0/", href: "https://commons.wikimedia.org/wiki/File:2026_Zv%C3%ABrnec_protests_Tirana_bulevard_June_6th_-_4.jpg" },
  { src: "/explainer/sign-1989.jpg", width: 960, height: 720, author: "Terfili", license: "CC BY 4.0", licenseHref: "https://creativecommons.org/licenses/by/4.0/", href: "https://commons.wikimedia.org/wiki/File:2026_Zv%C3%ABrnec_protests_Tirana_bulevard_June_4th_-_1.jpg" },
  { src: "/explainer/chalk.jpg", width: 960, height: 720, author: "Terfili", license: "CC BY 4.0", licenseHref: "https://creativecommons.org/licenses/by/4.0/", href: "https://commons.wikimedia.org/wiki/File:2026_Zv%C3%ABrnec_protests_Tirana_bulevard_June_7th_-_4.jpg" },
  { src: "/explainer/big-flag.jpg", width: 960, height: 720, author: "Terfili", license: "CC BY 4.0", licenseHref: "https://creativecommons.org/licenses/by/4.0/", href: "https://commons.wikimedia.org/wiki/File:2026_Zv%C3%ABrnec_protests_Tirana_bulevard_June_3rd_-1.jpg" },
  { src: "/explainer/toronto.jpg", width: 960, height: 720, author: "Qviri", license: "CC BY 4.0", licenseHref: "https://creativecommons.org/licenses/by/4.0/", href: "https://commons.wikimedia.org/wiki/File:Flamingo_Revolution_rally_in_Toronto,_June_6,_2026_(2).jpg" },
  { src: "/explainer/car-roof.jpg", width: 960, height: 720, author: "Albinfo", license: "CC BY 4.0", licenseHref: "https://creativecommons.org/licenses/by/4.0/", href: "https://commons.wikimedia.org/wiki/File:Flamingo_Revolution_Tirana_Protest_nr15_June_14_2026_45.jpg" },
  { src: "/explainer/berlin-signs.jpg", width: 960, height: 720, author: "Roy Zuo", license: "CC BY-SA 4.0", licenseHref: "https://creativecommons.org/licenses/by-sa/4.0/", href: "https://commons.wikimedia.org/wiki/File:(20260621_164919327)_Flamingo_Revolution_Berlin.jpg" },
  { src: "/explainer/july.jpg", width: 960, height: 720, author: "Matete Plays", license: "CC BY-SA 4.0", licenseHref: "https://creativecommons.org/licenses/by-sa/4.0/", href: "https://commons.wikimedia.org/wiki/File:Flamingo_Revolution_on_4_July_2026.jpg" },
  { src: "/explainer/august.jpg", width: 960, height: 720, author: "Matete Plays", license: "CC BY-SA 4.0", licenseHref: "https://creativecommons.org/licenses/by-sa/4.0/", href: "https://commons.wikimedia.org/wiki/File:Flamingo_Revolution_on_1_August_2026.jpg" },
  { src: "/explainer/police-flag.jpg", width: 960, height: 720, author: "Vyolltsa", license: "CC0", licenseHref: "https://creativecommons.org/publicdomain/zero/1.0/", href: "https://commons.wikimedia.org/wiki/File:The_police_and_protesters_while_waving_the_flag_in_Tirana_on_Albanian_Independence_Day,_Albania.jpg" },
  { src: "/explainer/rain.jpg", width: 960, height: 720, author: "Vyolltsa", license: "CC0", licenseHref: "https://creativecommons.org/publicdomain/zero/1.0/", href: "https://commons.wikimedia.org/wiki/File:Protest_in_the_rain_at_Skanderbeg_Square_on_Albanian_Independence_Day,_Tirana.jpg" },
];

export const SURVEY_URL =
  "https://citizens.al/2026/11/23/kostoja-e-jeteses-emigrimi-dhe-korrupsioni-shqetesimet-kryesore-te-shqiptareve/";

export const explainerSources = {
  project: {
    name: "Citizens.al",
    href: "https://citizens.al/2026/06/08/dokumentet-qe-zbulojne-kush-po-e-merr-ne-kontroll-zvernecin-dhe-sazanin/",
  },
  laws: {
    name: "Citizens.al",
    href: "https://citizens.al/2026/06/02/investitoret-strategjike-ligji-qe-u-dha-privateve-bregdetin/",
  },
  nature: {
    name: "Citizens.al",
    href: "https://citizens.al/2026/06/08/vlerat-natyrore-te-zones-se-mbrojtur-pishe-poro-narte-perballe-sfidave-aktuale/",
  },
  demands: {
    name: "Citizens.al",
    href: "https://citizens.al/2026/06/23/pas-23-ditesh-proteste-qytetaret-artikulojne-pese-kerkesa-ndaj-qeverise/",
  },
  hundred: {
    name: "Citizens.al",
    href: "https://citizens.al/2026/09/07/100-dite-revolucioni-flamingo-kultura-e-re-e-protestes-qytetare/",
  },
  court: {
    name: "Citizens.al",
    href: "https://citizens.al/2026/11/26/kushtetuesja-pezullon-gjobat-e-paketes-anti-proteste/",
  },
  diaspora: {
    name: "Citizens.al",
    href: "https://citizens.al/2026/06/09/diaspora-i-bashkohet-revolucionit-flamingo/",
  },
  force: {
    name: "Citizens.al",
    href: "https://citizens.al/2026/11/29/nga-plumbat-e-gomes-te-dronet-ku-jane-kufijte-ligjore-te-nderhyrjes-policore/",
  },
  survey: { name: "Citizens.al", href: SURVEY_URL },
  studentsFaktoje: {
    name: "Faktoje.al",
    href: "https://faktoje.al/studentet-refuzojne-dialogun-me-ramen-kerkojne-doreheqje/",
  },
  narta: {
    name: "Citizens.al",
    href: "https://citizens.al/2026/05/25/narte-zona-e-mbrojtur-rrethohet-nga-telat-me-gjemba/",
  },
  wave: {
    name: "Citizens.al",
    href: "https://citizens.al/2026/06/07/tete-dite-proteste-nga-narta-te-shqiperia-e-re/",
  },
  rrjoll: {
    name: "Citizens.al",
    href: "https://citizens.al/2026/06/13/nje-tjeter-gardh-bie-banoret-e-rrjollit-protestojne-kunder-punimeve-per-resortin-turistik/",
  },
  kakome: {
    name: "Citizens.al",
    href: "https://citizens.al/en/2026/06/21/After-the-red-and-yellow-berry-and-the-pear--the-Kakomese-fence-also-falls./",
  },
  mertur: {
    name: "Citizens.al",
    href: "https://citizens.al/2026/07/06/nikaj-merturi-organizohet-ne-proteste-per-mbrojtjen-e-lumit/",
  },
  students: {
    name: "Citizens.al",
    href: "https://citizens.al/2026/10/13/studentet-rizgjojne-protesten-policia-pergjigjet-me-dhune/",
  },
  assembly: {
    name: "Citizens.al",
    href: "https://citizens.al/2026/11/25/nga-bulevardi-ne-trotuar-qeveria-po-tkurr-me-ligje-dhe-me-force-te-drejten-e-tubimit/",
  },
  independence: {
    name: "Citizens.al",
    href: "https://citizens.al/2026/11/28/dita-182-28-nentori-nen-gaz-lotsjelles-drone-mbi-protestuesit-30-te-lenduar/",
  },
  akerni: {
    name: "Citizens.al",
    href: "https://citizens.al/2026/05/18/narte-qytetaret-rrezojne-gardhin-dhe-zbulojne-fadromat-ne-zonen-e-mbrojtur/",
  },
  zvernec: {
    name: "Citizens.al",
    href: "https://citizens.al/2026/05/31/shqiperia-nuk-shitet-dhuna-ne-zvernec-ndez-protesten-ne-tirane/",
  },
  parliament: {
    name: "Citizens.al",
    href: "https://citizens.al/en/2026/06/17/European-Parliament-calls-for-ban-on-construction-in-protected-areas/",
  },
  park: {
    name: "EuroNatur",
    href: "https://www.euronatur.org/en/what-we-do/news/major-success-river-vjosa-becomes-national-park",
  },
  delta: {
    name: "Yale Environment 360",
    href: "https://e360.yale.edu/features/jared-kushner-albania-vjose-vjosa-river-hotel",
  },
  strategic: {
    name: "Citizens.al",
    href: "https://citizens.al/2025/01/16/nga-vizitor-ne-investitor-strategjik-si-e-siguroi-sazanin-jared-kushner/",
  },
  portsLaw: {
    name: "Citizens.al",
    href: "https://citizens.al/2026/04/08/ligj-me-porosi-edhe-per-jared-kushner/",
  },
  spak: {
    name: "Al Jazeera",
    href: "https://www.aljazeera.com/news/2026/6/4/thousands-protest-kushner-linked-coastal-resort-project-in-albania",
  },
  secondDay: {
    name: "Citizens.al",
    href: "https://citizens.al/2026/06/01/protesta-nga-zverneci-deri-ne-rrjoll-shqiptaret-po-thone-boll/",
  },
  largest: {
    name: "Al Jazeera",
    href: "https://www.aljazeera.com/news/2026/6/11/thousands-rally-in-albania-in-largest-protest-yet-against-kushner-resort",
  },
  moratorium: {
    name: "Euronews Albania",
    href: "https://euronews.al/en/?p=85264",
  },
  biggestDay: {
    name: "Al Jazeera",
    href: "https://www.aljazeera.com/gallery/2026/6/21/albanian-protesters-rally-against-kushner-backed-resort-in-protected-area",
  },
  dutch: {
    name: "Citizens.al",
    href: "https://citizens.al/2026/07/09/projekti-i-kushner-hetohet-edhe-ne-parlamentin-holandez/",
  },
  sazan: {
    name: "Citizens.al",
    href: "https://citizens.al/2026/07/20/revolucioni-flamingo-shkon-ne-sazan/",
  },
  parliamentSitting: {
    name: "Exit",
    href: "https://exit.al/en/primary/thousands-protest-outside-the-albanian-parliament-demanding-the-governme-i48055",
  },
  rubberBullets: {
    name: "Reuters / SRN News",
    href: "https://srnnews.com/albanian-anti-government-protesters-clash-with-police-in-tirana/",
  },
  sixthDay: {
    name: "Al Jazeera",
    href: "https://www.aljazeera.com/news/2026/10/18/chaos-in-tirana-demonstrators-determined-to-not-give-up-so-easily",
  },
  journalists: {
    name: "OBC Transeuropa",
    href: "https://www.balcanicaucaso.org/en/cp_article/journalists-safety-at-risk-during-protests-in-tirana",
  },
  novemberWeekend: {
    name: "OBC Transeuropa",
    href: "https://www.balcanicaucaso.org/en/cp_article/tirana-is-burning/",
  },
  liberationDay: {
    name: "AFP / Free Malaysia Today",
    href: "https://www.freemalaysiatoday.com/category/world/2026/11/30/albanian-cops-fire-tear-gas-on-anti-government-protesters",
  },
};

export const explainerContent: Record<Locale, ExplainerContent> = {
  sq: {
    heroLead:
      "Që nga 31 maji 2026, në Tiranë protestohet çdo ditë kundër qeverisë. Diaspora është pjesë e kësaj lëvizjeje.",
    heroCta: "Çfarë po ndodh?",
    kicker: "Për kë e dëgjon për herë të parë",
    title: "Çfarë po ndodh në Shqipëri?",
    intro:
      "Një protestë për të mbrojtur një lagunë u kthye në një lëvizje mbarëkombëtare. Qytetarët kërkojnë largimin e qeverisë së Edi Ramës, kryeministër që nga viti 2013, dhe një shtet që u jep llogari.",
    questions: [
      {
        title: "Pse nisi?",
        body: "Banorë dhe aktivistë kundërshtuan një resort luksoz në Zvërnec, pranë Vlorës, në zonën e mbrojtur Vjosë-Nartë. Më 30 maj 2026, rojet private tërhoqën zvarrë një protestues, në prani të policisë. Të nesërmen qindra qytetarë marshuan në Tiranë: “Shqipëria nuk shitet”.",
        photo: 0,
        source: explainerSources.zvernec,
      },
      {
        title: "Kush qëndron pas projektit?",
        body: "Kompania Zvërnec South Adriatic Development. Sipas regjistrave që shqyrtoi Citizens.al, ajo kaloi te një shoqëri në Katar e lidhur me grupin e vëllezërve Al-Khayyat. Projekti lidhet edhe me Jared Kushnerin. Qeveria ka folur për 4 miliardë euro investime.",
        photo: 6,
        source: explainerSources.project,
      },
      {
        title: "Cilat ligje e hapën rrugën?",
        body: "Më 2015, ligji për investimet strategjike u dha privatëve privilegje të posaçme. Më 2022, qeveria tkurri zonat e mbrojtura me rreth 20%. Më 2024, ndryshimet në ligjin për zonat e mbrojtura lejuan më shumë ndërtime brenda tyre.",
        photo: 7,
        source: explainerSources.laws,
      },
      {
        title: "Pse flamingoja?",
        body: "Në Lagunën e Nartës janë vëzhguar deri në 3 000 flamingo. Zona Pishë Poro–Nartë strehon rreth 2 500 specie, mes tyre 248 lloje shpendësh. Zogu u bë simboli i lëvizjes dhe i dha emrin.",
        photo: 1,
        source: explainerSources.nature,
      },
      {
        title: "Pse u zgjerua?",
        body: "Zvërneci u bë shembulli i një problemi më të madh. Në anketën SecuriMeter 2026, 97% e të anketuarve në Shqipëri shqetësohen për koston e jetesës, 95% për emigrimin dhe 92% e shohin korrupsionin të përhapur gjerësisht.",
        photo: 2,
        source: explainerSources.survey,
      },
      {
        title: "Çfarë kërkohet?",
        body: "Pesë kërkesa, të lexuara në shesh në ditën e 23-të: dorëheqja e kryeministrit dhe e qeverisë, një qeveri teknike jopartiake, ndryshime kushtetuese me referendum, shfuqizimi i ligjeve që hapën zonat e mbrojtura dhe një kontratë e re sociale.",
        photo: 3,
        source: explainerSources.demands,
      },
      {
        title: "Kush proteston?",
        body: "Familje, nënpunës, profesionistë, aktivistë, pensionistë dhe diaspora, pa një strukturë drejtuese. Lëvizja është jopartiake dhe refuzon ndarjen PS–PD; në disa protesta ka marrë pjesë edhe opozita.",
        photo: 4,
        source: explainerSources.hundred,
      },
      {
        title: "Çfarë duan studentët?",
        body: "Nga 13 tetori u bashkuan studentët, më pas gjimnazistë e pedagogë. Kërkojnë kushte më të mira në universitete e konvikte dhe dorëheqjen e kryeministrit. Studentët në protestë e kanë refuzuar dialogun me Ramën.",
        photo: 5,
        source: explainerSources.studentsFaktoje,
      },
      {
        title: "Si u përgjigj qeveria?",
        body: "Me akte të miratuara me urgjencë, në fuqi nga 29 tetori, zgjeroi kompetencat e policisë për të ndaluar tubime dhe shtoi gjoba. Policia vuri mbi 300 gjoba për bllokim rruge. Më 26 nëntor, Gjykata Kushtetuese i pezulloi këto gjoba; pjesa tjetër mbetet në fuqi.",
        photo: 8,
        source: explainerSources.court,
      },
      {
        title: "Çfarë thotë Evropa?",
        body: "Më 17 qershor, Parlamenti Evropian kërkoi shfuqizimin e ndryshimeve të 2024-s në ligjin për zonat e mbrojtura dhe ndalimin e menjëhershëm të lejeve e punimeve atje. Rezoluta nuk është ligjërisht e detyrueshme.",
        photo: 9,
        source: explainerSources.parliament,
      },
      {
        title: "Ç'rol ka diaspora?",
        body: "Brenda dhjetë ditëve, shqiptarët protestuan në rreth 20 qytete të botës. Më pas erdhën me autokolona në Tiranë, e disa edhe me anije nga Brindisi në Vlorë. Sot protestat jashtë vendit numërohen me qindra.",
        photo: 10,
        source: explainerSources.diaspora,
      },
      {
        title: "Ku jemi sot?",
        body: "Protesta vazhdon çdo ditë. Më 28 nëntor policia hodhi gaz lotsjellës nga dronë dhe 61 veta morën ndihmë mjekësore: protestues, policë, gazetarë dhe kalimtarë. Përplasjet u përsëritën më 29 nëntor, kur një deputet opozite u godit me plumb gome.",
        photo: 11,
        source: explainerSources.force,
      },
    ],
    photoAlts: [
      "Ishulli i Zvërnecit dhe Laguna e Nartës nga lart, me detin në sfond",
      "Flamingo në Lagunën e Nartës",
      "Vizatim nga protesta: flamingo, një buldozer dhe fjalët anglisht “Dua t'i shoh me pushime, jo buldozerë”",
      "Një flamingo prej kartoni mbi turmën me flamuj në Tiranë, 13 qershor 2026",
      "Protestues duke marshuar në bulevardin e Tiranës, 14 qershor 2026",
      "Protestë natën në Tiranë, tetor 2026",
      "Protestues në Cyrih me pankartat “Nuk shitet” dhe “Ivanka go home”, 11 korrik 2026",
      "Pankartë në Cyrih: “Repeal law 21/2024” (Shfuqizoni ligjin 21/2024), 11 korrik 2026",
      "Policia dhe barriera të rrëzuara natën në Tiranë, 18 tetor 2026",
      "Flamuj shqiptarë përpara Portës së Brandenburgut në Berlin, 21 qershor 2026",
      "Protestues me flamuj shqiptarë në Cyrih, 11 korrik 2026",
      "Tym mbi sheshin Skënderbej natën, 28 nëntor 2026",
    ],
    gallery: {
      title: "Pamje nga protesta",
      captions: [
        "“Revolucion”, 14 qershor 2026",
        "Një flamingo fluturon mbi turmën, 6 qershor 2026",
        "“Berlin 1989, Tiranë 2026”, 4 qershor 2026",
        "Fëmijët vizatojnë në bulevard, 7 qershor 2026",
        "Flamuri kalon dorë më dorë, 3 qershor 2026",
        "Toronto, Kanada, 6 qershor 2026",
        "Mbi çatinë e makinës, 14 qershor 2026",
        "Berlin, Gjermani, 21 qershor 2026",
        "Bulevardi plot, 4 korrik 2026",
        "Nata e 1 gushtit 2026",
        "Flamuri përballë mburojave, 28 nëntor 2026",
        "Shiu dhe tymi në sheshin Skënderbej, 28 nëntor 2026",
      ],
    },
    slider: { questions: "Pyetje për protestën", prev: "Rrëshqit majtas", next: "Rrëshqit djathtas", goTo: "Shko te" },
    photosLabel: "Foto",
    photosNote: "Wikimedia Commons, të zvogëluara ose të prera",
    survey: {
      title: "Pakënaqësia pas protestës, në shifra",
      stats: [
        { value: "97%", label: "shqetësohen për koston e jetesës" },
        { value: "95%", label: "shqetësohen për emigrimin" },
        { value: "92%", label: "e shohin korrupsionin të përhapur gjerësisht" },
        { value: "61%", label: "e familjeve kanë bërë pagesa informale në shëndetësi" },
      ],
      note: "Anketa SecuriMeter 2026 e Këshillit për Bashkëpunim Rajonal, 1–17 shtator 2026; shifrat për Shqipërinë.",
    },
    timelineTitle: "Si arritëm këtu",
    timeline: [
      { date: "2023", iso: "2023", title: "Aeroporti pranë lagunës", body: "Komiteti i Konventës së Bernës, traktati evropian për natyrën, i kërkon qeverisë të ndalë ndërtimin e aeroportit pranë lagunës, derisa të bëhet një vlerësim i plotë mjedisor.", source: explainerSources.delta },
      { date: "Mars 2023", iso: "2023-03", title: "Park kombëtar, por jo i plotë", body: "Vjosa shpallet park kombëtar, i pari në Evropë për një lumë të egër. Organizatat mjedisore kërkojnë që mbrojtja të shtrihet edhe në deltë.", source: explainerSources.park },
      { date: "Shkurt 2024", iso: "2024-02", title: "Ligji 21/2024", body: "Kuvendi ndryshon ligjin për zonat e mbrojtura. Sipas ambientalistëve, ndryshimi i lejon qeverisë të miratojë aty resorte me pesë yje.", source: explainerSources.delta },
      { date: "Mars 2024", iso: "2024-03", title: "Plani bëhet publik", body: "Jared Kushner paraqet planet për resorte në Zvërnec dhe Sazan. Propozimi i ishte dorëzuar qeverisë më 27 dhjetor 2023, pa u bërë publik.", source: explainerSources.strategic },
      { date: "30 dhjetor 2024", iso: "2024-12-30", title: "“Investitor strategjik”", body: "Qeveria i jep statusin projektit për Sazanin: rreth 1,4 miliardë euro dhe 45 nga 562 hektarët e ishullit. Vendimi nuk e përmend Zvërnecin.", source: explainerSources.strategic },
      { date: "Prill 2026", iso: "2026-04", title: "“Ligj me porosi”", body: "Një deputete socialiste thotë se pa ndryshimet që ajo propozoi në ligjin për portet turistike, Kushneri do të tërhiqej nga Sazani.", source: explainerSources.portsLaw },
      { date: "16 maj", iso: "2026-05-16", title: "Gardhi i parë", body: "Protesta e parë publike pranë kantierit në Akërni, Pishë Poro-Nartë.", source: explainerSources.akerni },
      { date: "23 maj", iso: "2026-05-23", title: "Laguna e Nartës", body: "Tubim kundër ndërtimeve në ligatinën e mbrojtur.", source: explainerSources.narta },
      { date: "30 maj", iso: "2026-05-30", title: "Shkëndija", body: "Pamjet e protestuesit të tërhequr zvarrë në Zvërnec nxisin zemërim në gjithë vendin.", source: explainerSources.zvernec },
      { date: "31 maj", iso: "2026-05-31", title: "Dita e parë në Tiranë", body: "Qindra veta marshojnë deri te Kryeministria: “Shqipëria nuk shitet”." },
      { date: "1 qershor", iso: "2026-06-01", title: "Nga Zvërneci në Rrjoll", body: "Banorë të Rrjollit, që kundërshtojnë një tjetër projekt turistik, i bashkohen protestës. Ministria e Brendshme rrethohet simbolikisht me tela me gjemba.", source: explainerSources.secondDay },
      { date: "2 qershor", iso: "2026-06-02", title: "Hetimi për tokën", body: "Prokuroria e Posaçme kundër korrupsionit njofton se heton fondet për blerjen e titujve të tokës dhe shitjen e tyre te investitorët.", source: explainerSources.spak },
      { date: "4 qershor", iso: "2026-06-04", title: "Vala kombëtare", body: "Protesta në tetë qytete shqiptare njëkohësisht.", source: explainerSources.wave },
      { date: "6 qershor", iso: "2026-06-06", title: "Pesë kërkesat", body: "Java e parë mbyllet me pesë kërkesa dhe protesta edhe në qytete të tjera. Rama shkruan se morën pjesë rreth 2 000 veta; Faktoje, që verifikon faktet, e quan shifrën të pavërtetë." },
      { date: "8 qershor", iso: "2026-06-08", title: "Kush qëndron pas projektit", body: "Dokumente të regjistrit të biznesit tregojnë se grupi i vëllezërve katarianë Al-Khayyat po merr gjithnjë e më drejtpërdrejt kontrollin e projektit.", source: explainerSources.project },
      { date: "10 qershor", iso: "2026-06-10", title: "Paralajmërimi nga Brukseli", body: "Turma shtrihet afro 800 metra në bulevard. Bashkimi Evropian kërkon veprim pa vonesë; Rama thotë se projekti do të ketë vlerësim mjedisor.", source: explainerSources.largest },
      { date: "13 qershor", iso: "2026-06-13", title: "Rrjolli", body: "Banorët rrëzojnë gardhin e një tjetër resorti në zonë të mbrojtur.", source: explainerSources.rrjoll },
      { date: "14 qershor", iso: "2026-06-14", title: "Drejt Rinasit", body: "Marshimi bllokon plotësisht autostradën Tiranë–Durrës për herë të parë. Një kordon policie e ndal disa kilometra para aeroportit." },
      { date: "17 qershor", iso: "2026-06-17", title: "Parlamenti Evropian", body: "Kërkon shfuqizimin e ndryshimeve të vitit 2024 në ligjin për zonat e mbrojtura dhe ndalimin e ndërtimeve të reja në to. Rezoluta nuk është ligjërisht e detyrueshme.", source: explainerSources.parliament },
      { date: "20 qershor", iso: "2026-06-20", title: "Dita më e madhe", body: "Diaspora mbërrin me autokolona. Në shesh vlerësohen mbi 100 000 veta.", source: explainerSources.biggestDay },
      { date: "21 qershor", iso: "2026-06-21", title: "Kakomeja", body: "Banorët rrëzojnë gardhin që rrethon gjirin e Kakomesë.", source: explainerSources.kakome },
      { date: "5 korrik", iso: "2026-07-05", title: "Nikaj-Mërturi", body: "Banorët protestojnë për të mbrojtur lumin nga hidrocentralet.", source: explainerSources.mertur },
      { date: "9 korrik", iso: "2026-07-09", title: "Pyetje në parlamentin holandez", body: "Dy deputetë pyesin qeverinë e tyre për rolin e kompanive holandeze në projekt dhe nëse ato fshehin pronarët përfitues.", source: explainerSources.dutch },
      { date: "20 korrik", iso: "2026-07-20", title: "Protesta shkon në Sazan", body: "Në ditën e 50-të, aktivistë, artistë e qytetarë mbajnë një aksion në ishull dhe kërkojnë anulimin e projekteve e të ligjit 21/2024.", source: explainerSources.sazan },
      { date: "13 tetor", iso: "2026-10-13", title: "Studentët", body: "Nisin protestat e studentëve për kushtet në universitete dhe koston e studimeve.", source: explainerSources.students },
      { date: "29 tetor", iso: "2026-10-29", title: "Rregulla të reja për tubimet", body: "Qeveria zgjeron kompetencat e policisë për të ndaluar tubime dhe shton gjoba. Më 26 nëntor, Gjykata Kushtetuese pezullon gjobat për bllokimin e rrugëve.", source: explainerSources.assembly },
      { date: "28 nëntor", iso: "2026-11-28", title: "Dita e Pavarësisë", body: "Protestues nga Shqipëria dhe diaspora mblidhen në Sheshin Skënderbej; nisin përplasje dhe policia hedh për herë të parë gaz lotsjellës nga dronë.", source: explainerSources.independence },
    ],
    sourceLabel: "Burimi",
    readMore: "Lexo më shumë te {name}",
    links: {
      demands: "Lexo kërkesat e plota",
      tracker: "Ndiq protestën ditë pas dite",
      sister: "Më shumë te Flamingo Revolution",
    },
  },
  en: {
    heroLead:
      "Since 31 May 2026, people have protested against Albania's government every day in Tirana. We are the diaspora's part of that movement.",
    heroCta: "What is happening?",
    kicker: "New to this? Start here",
    title: "What is happening in Albania?",
    intro:
      "A protest to protect a lagoon grew into a national movement. Its demand: that the government of Edi Rama, prime minister since 2013, step down, and that the state answer to its citizens.",
    questions: [
      {
        title: "Why did it begin?",
        body: "Residents and activists opposed a luxury resort in Zvërnec, on Albania's southern coast, inside the Vjosa-Narta protected area. On 30 May 2026, private guards dragged a protester away in the presence of police. The next day hundreds marched in Tirana: “Albania is not for sale”.",
        photo: 0,
        source: explainerSources.zvernec,
      },
      {
        title: "Who is behind the project?",
        body: "A company called Zvërnec South Adriatic Development. Records examined by Citizens.al show it passed to a Qatar-based firm tied to the Al-Khayyat brothers' group. The project is also linked to Jared Kushner. The government has spoken of €4 billion in investment.",
        photo: 6,
        source: explainerSources.project,
      },
      {
        title: "Which laws opened the way?",
        body: "In 2015 the strategic-investments law gave private firms special privileges. In 2022 the government shrank protected areas by about 20%. In 2024 changes to the protected-areas law allowed more building inside them.",
        photo: 7,
        source: explainerSources.laws,
      },
      {
        title: "Why the flamingo?",
        body: "Up to 3,000 flamingos have been seen in Narta Lagoon. The Pishë Poro–Narta area shelters about 2,500 species, 248 of them birds. The flamingo became the movement's symbol and gave it its name.",
        photo: 1,
        source: explainerSources.nature,
      },
      {
        title: "Why did it grow?",
        body: "Zvërnec came to stand for a bigger problem. In the SecuriMeter 2026 survey, 97% of respondents in Albania worry about the cost of living and 95% about emigration, and 92% see corruption as widespread.",
        photo: 2,
        source: explainerSources.survey,
      },
      {
        title: "What do people want?",
        body: "Five demands, read out in the square on day 23: the resignation of the prime minister and government, a non-partisan technical government, constitutional changes by referendum, the repeal of the laws that opened up protected areas, and a new social contract.",
        photo: 3,
        source: explainerSources.demands,
      },
      {
        title: "Who is protesting?",
        body: "Families, office workers, professionals, activists, pensioners and Albanians abroad, with no leadership structure. The movement is non-partisan and rejects the split between the two big parties; the opposition has also taken part in some protests.",
        photo: 4,
        source: explainerSources.hundred,
      },
      {
        title: "What do the students want?",
        body: "Students joined from 13 October, then high-school pupils and lecturers. They want better conditions in universities and dormitories, and the prime minister's resignation. Students at the protests have refused talks with Rama.",
        photo: 5,
        source: explainerSources.studentsFaktoje,
      },
      {
        title: "How has the government responded?",
        body: "Acts passed urgently, in force from 29 October, widened police powers to ban gatherings and added fines. Police issued over 300 fines for blocking roads. On 26 November the Constitutional Court suspended those fines; the rest stays in force.",
        photo: 8,
        source: explainerSources.court,
      },
      {
        title: "What does Europe say?",
        body: "On 17 June the European Parliament called for the repeal of the 2024 changes to the protected-areas law and an immediate halt to permits and works there. The resolution is not legally binding.",
        photo: 9,
        source: explainerSources.parliament,
      },
      {
        title: "What is the diaspora's role?",
        body: "Within ten days, Albanians had protested in around 20 cities worldwide. They later came to Tirana in car convoys, and some by boat from Brindisi to Vlorë. Protests abroad now number in the hundreds.",
        photo: 10,
        source: explainerSources.diaspora,
      },
      {
        title: "Where do things stand?",
        body: "The protest goes on every day. On 28 November police dropped tear gas from drones and 61 people received medical care: protesters, officers, journalists and passers-by. Clashes resumed on 29 November, when an opposition MP was hit by a rubber bullet.",
        photo: 11,
        source: explainerSources.force,
      },
    ],
    photoAlts: [
      "Zvërnec island and Narta Lagoon from above, with the sea beyond",
      "Flamingos in Narta Lagoon",
      "A drawing from the protest: flamingos, a bulldozer and the words “I want to see them on vacation, not bulldozers”",
      "A cardboard flamingo above the crowd and flags in Tirana, 13 June 2026",
      "Protesters marching down Tirana's boulevard, 14 June 2026",
      "A night protest in Tirana, October 2026",
      "Protesters in Zurich with signs reading “Nuk shitet” (Not for sale) and “Ivanka go home”, 11 July 2026",
      "A sign in Zurich: “Repeal law 21/2024”, 11 July 2026",
      "Police and toppled barriers at night in Tirana, 18 October 2026",
      "Albanian flags before the Brandenburg Gate in Berlin, 21 June 2026",
      "Protesters with Albanian flags in Zurich, 11 July 2026",
      "Smoke over Skanderbeg Square at night, 28 November 2026",
    ],
    gallery: {
      title: "Scenes from the protest",
      captions: [
        "“Revolution”, 14 June 2026",
        "A flamingo floats above the crowd, 6 June 2026",
        "“Berlin 1989, Tirana 2026”, 4 June 2026",
        "Children draw on the boulevard, 7 June 2026",
        "The flag passes from hand to hand, 3 June 2026",
        "Toronto, Canada, 6 June 2026",
        "On the roof of a car, 14 June 2026",
        "Berlin, Germany, 21 June 2026",
        "The boulevard, full, 4 July 2026",
        "The night of 1 August 2026",
        "A flag facing the shields, 28 November 2026",
        "Rain and smoke in Skanderbeg Square, 28 November 2026",
      ],
    },
    slider: { questions: "Questions about the protest", prev: "Scroll left", next: "Scroll right", goTo: "Go to" },
    photosLabel: "Photos",
    photosNote: "Wikimedia Commons, resized or cropped",
    survey: {
      title: "The discontent behind the protest, in numbers",
      stats: [
        { value: "97%", label: "are worried about the cost of living" },
        { value: "95%", label: "are worried about emigration" },
        { value: "92%", label: "see corruption as widespread" },
        { value: "61%", label: "of families have made informal payments for health care" },
      ],
      note: "SecuriMeter 2026 survey by the Regional Cooperation Council, 1–17 September 2026; figures for Albania.",
    },
    timelineTitle: "How we got here",
    timeline: [
      { date: "2023", iso: "2023", title: "The airport by the lagoon", body: "The committee of the Bern Convention, Europe's nature treaty, urges the government to halt construction of an airport by the lagoon until a proper environmental assessment is done.", source: explainerSources.delta },
      { date: "March 2023", iso: "2023-03", title: "A national park, but not all of it", body: "The Vjosa is declared Europe's first wild river national park. Environmental groups ask for the delta to be protected too.", source: explainerSources.park },
      { date: "February 2024", iso: "2024-02", title: "Law 21/2024", body: "Parliament amends the protected-areas law. Environmentalists say the change lets the government approve five-star resorts there.", source: explainerSources.delta },
      { date: "March 2024", iso: "2024-03", title: "The plan goes public", body: "Jared Kushner presents plans for resorts in Zvërnec and on Sazan. The proposal had been submitted to the government on 27 December 2023, out of public view.", source: explainerSources.strategic },
      { date: "30 December 2024", iso: "2024-12-30", title: "“Strategic investor”", body: "The government grants the status to the Sazan project: about 1.4 billion euros and 45 of the island's 562 hectares. The decision does not mention Zvërnec.", source: explainerSources.strategic },
      { date: "April 2026", iso: "2026-04", title: "A “made-to-order law”", body: "A Socialist MP says that without the changes she proposed to the tourist-ports law, Kushner would withdraw from Sazan.", source: explainerSources.portsLaw },
      { date: "16 May", iso: "2026-05-16", title: "The first fence", body: "The first public protest beside the construction site in Akërni, in the Vjosa-Narta area.", source: explainerSources.akerni },
      { date: "23 May", iso: "2026-05-23", title: "Narta Lagoon", body: "A gathering against construction in the protected wetland.", source: explainerSources.narta },
      { date: "30 May", iso: "2026-05-30", title: "The spark", body: "Footage of the protester dragged away in Zvërnec stirs anger across the country.", source: explainerSources.zvernec },
      { date: "31 May", iso: "2026-05-31", title: "Day one in Tirana", body: "Hundreds march to the prime minister's office: “Albania is not for sale”." },
      { date: "1 June", iso: "2026-06-01", title: "From Zvërnec to Rrjoll", body: "Residents of Rrjoll, who oppose another tourism project, join the protest. The Interior Ministry is symbolically ringed with barbed wire.", source: explainerSources.secondDay },
      { date: "2 June", iso: "2026-06-02", title: "The land investigation", body: "The Special Prosecution against corruption says it is investigating the funds used to acquire the land titles and their sale to investors.", source: explainerSources.spak },
      { date: "4 June", iso: "2026-06-04", title: "The national wave", body: "Protests in eight Albanian cities at once.", source: explainerSources.wave },
      { date: "6 June", iso: "2026-06-06", title: "The five demands", body: "The first week closes with five demands and protests in other cities too. Rama writes that about 2,000 took part; the fact-checking site Faktoje rates the figure false." },
      { date: "8 June", iso: "2026-06-08", title: "Who is behind the project", body: "Business-registry documents show the group of the Qatari Al-Khayyat brothers taking ever more direct control of the project.", source: explainerSources.project },
      { date: "10 June", iso: "2026-06-10", title: "A warning from Brussels", body: "The crowd stretches half a mile down the boulevard. The European Union asks for action without delay; Rama says the project will have an environmental assessment.", source: explainerSources.largest },
      { date: "13 June", iso: "2026-06-13", title: "Rrjoll", body: "Residents pull down the fence of another resort in a protected area.", source: explainerSources.rrjoll },
      { date: "14 June", iso: "2026-06-14", title: "Toward the airport", body: "The march fully blocks the Tirana–Durrës highway for the first time. A police cordon stops it several kilometres short of the airport." },
      { date: "17 June", iso: "2026-06-17", title: "The European Parliament", body: "It calls for the 2024 changes to the protected-areas law to be repealed and for a halt to new construction there. The resolution is not legally binding.", source: explainerSources.parliament },
      { date: "20 June", iso: "2026-06-20", title: "The biggest day", body: "The diaspora arrives in car convoys. An estimated 100,000+ people are in the square.", source: explainerSources.biggestDay },
      { date: "21 June", iso: "2026-06-21", title: "Kakome", body: "Residents pull down the fence around Kakome bay.", source: explainerSources.kakome },
      { date: "5 July", iso: "2026-07-05", title: "Nikaj-Mërtur", body: "Residents protest to protect their river from hydropower plants.", source: explainerSources.mertur },
      { date: "9 July", iso: "2026-07-09", title: "Questions in the Dutch parliament", body: "Two MPs ask their government about the role of Dutch companies in the project and whether they hide its beneficial owners.", source: explainerSources.dutch },
      { date: "20 July", iso: "2026-07-20", title: "The protest goes to Sazan", body: "On day 50, activists, artists and citizens hold an action on the island, asking for the projects and Law 21/2024 to be cancelled.", source: explainerSources.sazan },
      { date: "13 October", iso: "2026-10-13", title: "The students", body: "Student protests begin, over university conditions and the cost of studying.", source: explainerSources.students },
      { date: "29 October", iso: "2026-10-29", title: "New rules on assembly", body: "The government widens police powers to ban gatherings and adds fines. On 26 November the Constitutional Court suspends the fines for blocking roads.", source: explainerSources.assembly },
      { date: "28 November", iso: "2026-11-28", title: "Independence Day", body: "Protesters from Albania and abroad gather in Skanderbeg Square; clashes follow, and police drop tear gas from drones for the first time.", source: explainerSources.independence },
    ],
    sourceLabel: "Source",
    readMore: "Read more on {name}",
    links: {
      demands: "Read the full demands",
      tracker: "Follow the protest day by day",
      sister: "More at Flamingo Revolution (in Albanian)",
    },
  },
};
