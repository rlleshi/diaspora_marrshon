import type { Locale } from "@/lib/content";
import { explainerSources, type Source } from "@/lib/explainer-content";

/**
 * /marshimi, the parts about the protests themselves. The violence section comes from this
 * site's day notes (data/participation.ts), where each claim's origin is recorded; "causes"
 * from flamingorevolution.eu/protestat. Same rules as the notes: every contested figure
 * carries its source, injured officers and protesters' own violence are stated, and no
 * protester is named.
 */
type Bilingual = Record<Locale, string>;

/** Every incident links to the day's note on /pulsi, and to the press where it has been checked. */
export const incidents: Array<{
  iso: string;
  date: Bilingual;
  title: Bilingual;
  body: Bilingual;
  sources?: Source[];
}> = [
  {
    iso: "2026-07-02",
    date: { sq: "2 korrik", en: "2 July" },
    title: { sq: "Spraj piperi dhe top uji te Kuvendi", en: "Pepper spray and water cannon at Parliament" },
    body: {
      sq: "Organizatorët akuzojnë policinë për dhunë. Policia njofton 19 të arrestuar dhe 15 efektivë të lënduar. Më 5 korrik gjykata i nxjerr të arrestuarit nga paraburgimi, dy prej tyre në arrest shtëpie.",
      en: "Organizers accuse the police of violence. Police report 19 arrests and 15 officers injured. On 5 July the court releases those arrested from custody, two of them to house arrest.",
    },
  },
  {
    iso: "2026-07-04",
    date: { sq: "4 korrik", en: "4 July" },
    title: { sq: "Te komisariati", en: "At the police station" },
    body: {
      sq: "Natën, një grup marshon drejt Komisariatit nr. 3 për 19 të arrestuarit e 2 korrikut. Thyhen xhama dhe policia përdor top uji. Të nesërmen gjykata i nxjerr të arrestuarit nga paraburgimi.",
      en: "At night a group marches to Police Station No. 3 over the 19 people arrested on 2 July. Windows are smashed and police use a water cannon. The next day the court releases those arrested from custody.",
    },
  },
  {
    iso: "2026-07-23",
    date: { sq: "23 korrik", en: "23 July" },
    title: { sq: "Gaz lotsjellës te Kuvendi", en: "Tear gas at Parliament" },
    body: {
      sq: "Në mëngjes policia përdor gaz lotsjellës dhe top uji ndaj protestuesve. Sipas mediave, deri në 23 vetë shoqërohen. Në mbrëmje sheshi mbushet po aq sa një ditë më parë. Mes të ndaluarve është edhe një gazetar i Citizens.al; Exit shkruan se dhjetëra veta u dërguan në spital.",
      en: "In the morning police use tear gas and water cannon on protesters. Media report up to 23 people detained. That evening the square is as full as the day before. Those detained include a Citizens.al journalist; Exit writes that dozens were taken to hospital.",
    },
    sources: [explainerSources.parliamentSitting],
  },
  {
    iso: "2026-10-13",
    date: { sq: "13 tetor", en: "13 October" },
    title: { sq: "Studentët ndiqen nëpër rrugica", en: "Students chased through the streets" },
    body: {
      sq: "Policia përdor gaz lotsjellës e top uji dhe i ndjek studentët nëpër Tiranë. Një të riu 19-vjeçar i thyhet këmba; pesë policë pezullohen dhe Avokati i Popullit nis hetim.",
      en: "Police use tear gas and water cannon and chase students through Tirana. A 19-year-old's leg is broken; five officers are suspended and the Ombudsman opens an inquiry.",
    },
    sources: [explainerSources.students],
  },
  {
    iso: "2026-10-15",
    date: { sq: "15 tetor", en: "15 October" },
    title: { sq: "Civilë me makina pa shenja", en: "Plainclothes men, unmarked cars" },
    body: {
      sq: "Natën, civilë me makina pa shenja identifikuese marrin protestues nga rruga. Policia raporton 56 të arrestuar, 16 prej tyre të mitur. Në Trauma mjekohen 14 protestues (katër të mitur) dhe 26 policë.",
      en: "At night plainclothes men in unmarked cars take protesters off the street. Police report 56 arrests, 16 of them minors. The Trauma hospital treats 14 protesters (four of them minors) and 26 officers.",
    },
  },
  {
    iso: "2026-10-17",
    date: { sq: "17 tetor", en: "17 October" },
    title: { sq: "Plumba gome", en: "Rubber bullets" },
    body: {
      sq: "Policia përdor plumba gome, gaz lotsjellës e top uji dhe i ndjek protestuesit deri në Bllok. Reuters raporton dy gazetarë të saj të goditur. Në spital paraqiten 24 protestues, 37 policë dhe katër kalimtarë. Drejtori i Policisë thotë se mjetet u përdorën në mënyrë të kufizuar dhe njofton shtatë efektivë të pezulluar.",
      en: "Police use rubber bullets, tear gas and water cannon and chase protesters as far as the Blloku district. Reuters reports two of its journalists hit. Hospitals see 24 protesters, 37 officers and four bystanders. The police chief says the means were used in a limited manner and announces seven officers suspended.",
    },
    sources: [explainerSources.rubberBullets],
  },
  {
    iso: "2026-10-18",
    date: { sq: "18 tetor", en: "18 October" },
    title: { sq: "Dhunë nga të dyja anët", en: "Violence on both sides" },
    body: {
      sq: "Policia përdor plumba gome, top uji dhe gaz lotsjellës. Merr zjarr Komisariati nr. 3, ku policia raporton dhjetë efektivë të lënduar. Një gazetare goditet nga një gur i hedhur drejt policisë dhe qëndron dhjetë ditë në spital.",
      en: "Police use rubber bullets, water cannon and tear gas. Police Station No. 3 catches fire, where police report ten officers injured. A journalist is hit by a stone thrown towards police and spends ten days in hospital.",
    },
    sources: [explainerSources.sixthDay, explainerSources.journalists],
  },
  {
    iso: "2026-10-24",
    date: { sq: "24 tetor", en: "24 October" },
    title: { sq: "Plagosja në sy", en: "The eye injury" },
    body: {
      sq: "Një protestues 28-vjeçar plagoset në sy dhe operohet, ditën kur policia përdor sërish plumba gome. Më 26 tetor Prokuroria e Tiranës nis hetim penal. Në spital shkojnë 13 protestues, gjashtë policë, tre punonjës të medias dhe një deputet.",
      en: "A 28-year-old protester is injured in the eye and operated on, on a day when police again use rubber bullets. On 26 October the Tirana prosecutor's office opens a criminal investigation. Thirteen protesters, six officers, three media workers and an MP go to hospital.",
    },
  },
  {
    iso: "2026-10-29",
    date: { sq: "29 tetor", en: "29 October" },
    title: { sq: "Rregulla të reja për tubimet", en: "New rules on assembly" },
    body: {
      sq: "Qeveria zgjeron kompetencat e policisë për të ndaluar tubime dhe shton gjoba. Më 26 nëntor, Gjykata Kushtetuese pezullon gjobat për bllokimin e rrugëve. Gjobat për dhunë ose fshehje të identitetit arrijnë deri në 500 000 lekë.",
      en: "The government widens police powers to ban gatherings and adds fines. On 26 November the Constitutional Court suspends the fines for blocking roads. Fines for violence or concealing one's identity go up to 500,000 lek (about 6,100 US dollars).",
    },
    sources: [explainerSources.assembly, explainerSources.liberationDay],
  },
  {
    iso: "2026-10-31",
    date: { sq: "31 tetor", en: "31 October" },
    title: { sq: "55 incidente ndaj gazetarëve", en: "55 incidents against journalists" },
    body: {
      sq: "Organizatat e gazetarëve numërojnë 55 incidente nga 13 deri më 31 tetor; në 41 prej tyre përfshihet policia. Të paktën gjashtë gazetarë janë goditur nga plumba gome.",
      en: "Journalists' organisations count 55 incidents from 13 to 31 October; police were involved in 41 of them. At least six journalists were hit by rubber bullets.",
    },
    sources: [explainerSources.journalists],
  },
  {
    iso: "2026-11-17",
    date: { sq: "17 nëntor", en: "17 November" },
    title: { sq: "Nga bulevardi në trotuar", en: "From the boulevard to the pavement" },
    body: {
      sq: "Sipas mediave vendase, policia i shtyn protestuesit nga bulevardi në trotuar. Një avokat dhe media vendase raportojnë 17 të shoqëruar, mes tyre një fotoreporter.",
      en: "According to local media, police push protesters off the boulevard onto the pavement. A lawyer and local media report 17 people taken away, among them a photojournalist.",
    },
    sources: [explainerSources.assembly],
  },
  {
    iso: "2026-11-28",
    date: { sq: "28 nëntor", en: "28 November" },
    title: { sq: "Gaz lotsjellës nga dronë", en: "Tear gas from drones" },
    body: {
      sq: "Në Ditën e Pavarësisë, policia hedh për herë të parë gaz lotsjellës nga dronë mbi shesh. Organizatat e gazetarëve numërojnë të paktën gjashtë punonjës të medias të goditur nga plumba gome, një kapsollë gazi ose top uji. Ministria e Shëndetësisë raporton 61 raste në spitale. Mes tyre janë 25 policë dhe 22 protestues. Disa protestues hedhin gurë, fishekzjarre e molotovë.",
      en: "On Independence Day police drop tear gas from drones over the square for the first time. Journalists' organisations count at least six media workers hit by rubber bullets, a tear-gas canister or water cannon. The Health Ministry reports 61 hospital cases. They include 25 officers and 22 protesters. Some protesters throw stones, fireworks and Molotov cocktails.",
    },
    sources: [explainerSources.novemberWeekend],
  },
  {
    iso: "2026-11-29",
    date: { sq: "29 nëntor", en: "29 November" },
    title: { sq: "Një deputet, i qëlluar pas shpine", en: "An MP shot in the back" },
    body: {
      sq: "Një efektiv policie qëllon pas shpine me plumb gome deputetin e opozitës Kliti Hoti. Deri në orën 15:00, Ministria e Shëndetësisë raporton 12 raste në spitale. Sipas AFP-së, ministri i Brendshëm njofton largimin e efektivit nga detyra; policia raporton 20 të arrestuar.",
      en: "A police officer shoots opposition MP Kliti Hoti in the back with a rubber bullet. By 15:00 the Health Ministry reports 12 hospital cases. According to AFP, the interior minister announces the officer's dismissal; police report 20 arrests.",
    },
    sources: [explainerSources.liberationDay],
  },
  {
    iso: "2026-11-30",
    date: { sq: "30 nëntor", en: "30 November" },
    title: { sq: "“Lironi protestuesit!”", en: "“Release the protesters!”" },
    body: {
      sq: "Protestuesit marshojnë te Drejtoria e Përgjithshme e Policisë së Shtetit dhe kërkojnë lirimin e të arrestuarve. Sipas mediave vendase, policia përdor spraj me piper e gaz lotsjellës dhe shoqëron disa persona.",
      en: "Protesters march to the State Police headquarters and demand the release of those arrested. According to local media, police use pepper spray and tear gas and take several people away.",
    },
  },
];

export const chapterIds = ["spark", "timeline", "violence", "accountability", "diaspora", "today"] as const;
export type ChapterId = (typeof chapterIds)[number];

type ProtestsContent = {
  hero: { title: string; lead: string; cta: string };
  chapter: string;
  /** unfolds and folds a long list */
  more: string;
  less: string;
  /** the page's story, in order: kicker, title and how each chapter opens; `next` leads into the one after */
  story: Record<ChapterId, { name: string; title: string; text: string[]; next?: string }>;
  violence: {
    stats: Array<{ value: string; label: string }>;
    statsNote: string;
    incidentsTitle: string;
    dayNote: string;
    dayBroadcast: string;
    sourceLabel: string;
    /** what has been done, and what is still asked for; each oldest first */
    accountability: Array<{ title: string; items: Array<{ iso: string; date: string; body: string }> }>;
    bothSides: string;
    safetyCta: string;
    latestDay: string;
  };
  causes: { title: string; topics: string[]; cta: string; sister: string };
};

export const protestsContent: Record<Locale, ProtestsContent> = {
  sq: {
    hero: {
      title: "Protesta vazhdon, përballë dhunës.",
      lead: "Që nga 31 maji 2026, qytetarët dalin në shesh kundër qeverisë. Protestës i janë përgjigjur me gaz lotsjellës, top uji, plumba gome dhe arrestime. Këtu: çfarë ka ndodhur, pse protestohet dhe çfarë ka bërë diaspora.",
      cta: "Dhuna, e dokumentuar",
    },
    chapter: "Kapitulli",
    more: "Shfaq të gjitha",
    less: "Shfaq më pak",
    story: {
      spark: {
        name: "Shkëndija",
        title: "Gjithçka nisi te një lagunë",
        text: [
          "Laguna e Nartës, pranë Vlorës, është shtëpia e mbi 200 llojeve të regjistruara. Aty janë vëzhguar deri në 3 000 flamingo. Në këtë zonë të mbrojtur, banorë dhe aktivistë kundërshtuan një resort luksoz.",
          "Më 30 maj 2026, në Zvërnec, roje private tërhoqën zvarrë një protestues në prani të policisë, që nuk ndërhyri. Pamjet përshkuan vendin. Flamingoja u bë simboli i asaj që erdhi më pas.",
        ],
        next: "Të nesërmen, protesta mbërriti në Tiranë.",
      },
      timeline: {
        name: "Vala",
        title: "Nga një lagunë te një vend i tërë",
        text: [
          "Qindra veta marshuan deri te Kryeministria me thirrjen “Shqipëria nuk shitet”. Brenda tri javësh, në shesh vlerësoheshin mbi 100 000.",
          "Zvërneci ishte bërë shembulli i një problemi më të madh. Dolën familje, nënpunës, profesionistë, pensionistë dhe diaspora, në një lëvizje jopartiake.",
        ],
        next: "Sheshi kërkoi dorëheqjen e qeverisë. Forca nuk vonoi.",
      },
      violence: {
        name: "Dhuna",
        title: "Përgjigjja: gaz, ujë, plumba gome",
        text: [
          "Në korrik, te Kuvendi, policia përdori spraj piperi, top uji e gaz lotsjellës. Nga 13 tetori, kur dolën studentët, forca u shtua: plumba gome, të mitur të shoqëruar në polici, gazetarë të goditur, një protestues i operuar në sy.",
          "Më 28 nëntor, Ditën e Pavarësisë, gazi lotsjellës u hodh nga dronë.",
        ],
        next: "Pas çdo dite të tillë mbeti e njëjta pyetje: kush jep llogari?",
      },
      accountability: {
        name: "Llogaria",
        title: "Kush jep llogari?",
        text: ["Gjykata, prokurorë, gazetarë dhe diplomatë janë marrë me atë që ndodhi në rrugë. Lëvizja kërkon hetim të pavarur."],
        next: "Zëri që kërkon llogari vjen edhe nga jashtë kufijve.",
      },
      diaspora: {
        name: "Diaspora",
        title: "Një shesh përtej kufijve",
        text: [
          "Shqiptarët jashtë vendit protestuan në qytetet ku jetojnë dhe u kthyen disa herë në Tiranë. Ndihmuan sheshin dhe e çuan zërin e tij te politikanët e mediat e huaja.",
        ],
        next: "Historia nuk ka mbaruar.",
      },
      today: {
        name: "Sot",
        title: "Protesta vazhdon",
        text: ["Kërkesa për dorëheqje mbetet. Studentët, gjimnazistët, pedagogët, qytetarët dhe diaspora vazhdojnë të kërkojnë një shtet që u jep llogari."],
      },
    },
    violence: {
      stats: [
        { value: "107", label: "protestues të lënduar në dy javë tetori" },
        { value: "269", label: "të mitur të shoqëruar në polici në të njëjtën periudhë" },
        { value: "61", label: "raste në spitale më 28 nëntor" },
        { value: "6+", label: "punonjës të medias të goditur më 28 nëntor" },
      ],
      statsNote:
        "Dy shifrat e para janë të ministrit të Brendshëm dhe të policisë, më 30 tetor: gjithsej 347 të lënduar, prej tyre 201 policë, 107 protestues dhe 39 kalimtarë, mes tyre edhe gazetarë. 61 rastet janë të Ministrisë së Shëndetësisë dhe përfshijnë 25 policë e 22 protestues. Punonjësit e medias: SafeJournalists dhe Shoqata e Gazetarëve të Shqipërisë.",
      incidentsTitle: "Ditët kryesore",
      dayNote: "Shënimi i ditës te Pulsi",
      dayBroadcast: "Transmetimi i ditës",
      sourceLabel: "Burimi",
      accountability: [
        {
          title: "Çfarë është bërë",
          items: [
            { iso: "2026-09-04", date: "4 shtator", body: "Gjykata e shpall të paligjshëm arrestimin e 14 protestuesve dhe i liron." },
            { iso: "2026-09-17", date: "17 shtator", body: "Gjykata shpall të paligjshme edhe arrestimet e 14 shtatorit dhe liron 12 protestues." },
            { iso: "2026-10-26", date: "26 tetor", body: "Prokuroria e Tiranës nis hetim penal për plagosjen në sy dhe për përdorimin e mundshëm joproporcional të forcës." },
            { iso: "2026-10-29", date: "29 tetor", body: "Një hetim i rrjetit të gazetarisë investigative BIRN numëron të paktën 16 protestues e qytetarë të plagosur nga 17 deri më 24 tetor." },
            { iso: "2026-10-30", date: "30 tetor", body: "Policia njofton shtatë efektivë të pezulluar e nën hetim." },
          ],
        },
        {
          title: "Çfarë kërkohet",
          items: [
            { iso: "2026-10-18", date: "18 tetor", body: "97 akademikë të diasporës kërkojnë hetim të pavarur për dhunën e policisë." },
            { iso: "2026-11-05", date: "5 nëntor", body: "Ambasadorja e Bashkimit Evropian kërkon që raportimet për forcë joproporcionale ndaj gazetarëve të trajtohen me përparësi." },
            { iso: "2026-11-10", date: "10 nëntor", body: "Eurodeputeti Andrey Kovatchev kërkon hetim për forcën joproporcionale që i atribuohet policisë, si edhe për dhunën e dëmtimin e pronës nga protestues." },
            { iso: "2026-11-21", date: "21 nëntor", body: "Lëvizja kërkon hetim të pavarur për dhunën dhe thotë se nuk hyn në bisedime me Ramën." },
          ],
        },
      ],
      bothSides:
        "Në disa protesta pati edhe dhunë nga protestues: gurë, mjete piroteknike, molotovë dhe zjarre te institucionet. Shënimet ditore i regjistrojnë edhe këto, bashkë me policët e lënduar.",
      safetyCta: "Siguria dhe të drejtat e tua",
      latestDay: "Dita e fundit te Pulsi",
    },
    causes: {
      title: "Përtej Zvërnecit, protesta mblodhi pakënaqësi të vjetra",
      topics: [
        "Korrupsioni dhe abuzimi me fondet publike",
        "Keqqeverisja dhe mungesa e llogaridhënies",
        "Shëndetësia dhe arsimi",
        "Trashëgimia natyrore dhe kulturore",
        "Emigrimi i të rinjve dhe shpopullimi",
        "Varfëria dhe rritja e çmimeve",
        "Përfaqësimi politik dhe demokracia",
        "Mungesa e perspektivës për të ardhmen",
        "Mungesa e drejtësisë dhe e mbrojtjes së të drejtave",
        "Ligjet e privatizimit pa kriter, si ligji 21/2024",
        "Arroganca e pushtetit",
        "Vështirësia për të kontribuar në mëmëdhe",
      ],
      cta: "Shiko dosjet e qeverisjes",
      sister: "Më shumë te Flamingo Revolution",
    },
  },
  en: {
    hero: {
      title: "The protest goes on, in the face of violence.",
      lead: "Since 31 May 2026, citizens have taken to the square against the government. They have been met with tear gas, water cannon, rubber bullets and arrests. Here: what has happened, why people protest and what the diaspora has done.",
      cta: "The violence, documented",
    },
    chapter: "Chapter",
    more: "Show all",
    less: "Show less",
    story: {
      spark: {
        name: "The spark",
        title: "It all began at a lagoon",
        text: [
          "Narta Lagoon, near Vlorë on Albania's southern coast, is home to more than 200 recorded species. Up to 3,000 flamingos have been seen there. In this protected area, residents and activists opposed a luxury resort project linked to Jared Kushner.",
          "On 30 May 2026, in Zvërnec, private guards dragged a protester away while police stood by. The footage went round the country. The flamingo became the symbol of what came next.",
        ],
        next: "The next day, the protest reached Tirana.",
      },
      timeline: {
        name: "The wave",
        title: "From one lagoon to a whole country",
        text: [
          "Hundreds marched to the prime minister's office chanting “Albania is not for sale”. Within three weeks, an estimated 100,000+ were in the square.",
          "Zvërnec had come to stand for a bigger problem. Families, office workers, professionals, pensioners and Albanians abroad came out, in a non-partisan movement.",
        ],
        next: "The square asked the government to resign. Force soon followed.",
      },
      violence: {
        name: "The violence",
        title: "The answer: gas, water, rubber bullets",
        text: [
          "In July, at Parliament, police used pepper spray, water cannon and tear gas. From 13 October, when the students came out, the force grew: rubber bullets, minors taken to police stations, journalists hit, a protester operated on for an eye injury.",
          "On 28 November, Independence Day, tear gas was dropped from drones.",
        ],
        next: "After each such day the same question remained: who answers for it?",
      },
      accountability: {
        name: "Accountability",
        title: "Who answers for it?",
        text: ["Courts, prosecutors, journalists and diplomats have taken up what happened in the streets. The movement asks for an independent investigation."],
        next: "The call for answers also comes from beyond the borders.",
      },
      diaspora: {
        name: "The diaspora",
        title: "A square beyond the borders",
        text: [
          "Albanians abroad protested in the cities where they live and came back to Tirana several times. They helped the square and carried its voice to politicians and media abroad.",
        ],
        next: "The story is not over.",
      },
      today: {
        name: "Today",
        title: "The protest goes on",
        text: ["The call to resign stands. Students, pupils, lecturers, citizens and the diaspora keep asking for a state that answers to them."],
      },
    },
    violence: {
      stats: [
        { value: "107", label: "protesters injured in two weeks of October" },
        { value: "269", label: "minors taken to police stations in the same period" },
        { value: "61", label: "hospital cases on 28 November" },
        { value: "6+", label: "media workers hit on 28 November" },
      ],
      statsNote:
        "The first two figures are the interior minister's and the police's, on 30 October: 347 injured in all, of whom 201 were police officers, 107 protesters and 39 passers-by, journalists among them. The 61 cases are the Health Ministry's and include 25 officers and 22 protesters. Media workers: SafeJournalists and the Association of Journalists of Albania.",
      incidentsTitle: "The key days",
      dayNote: "The day's note on Pulsi",
      dayBroadcast: "The day's broadcast (in Albanian)",
      sourceLabel: "Source",
      accountability: [
        {
          title: "What has been done",
          items: [
            { iso: "2026-09-04", date: "4 September", body: "The court rules the arrest of 14 protesters unlawful and releases them." },
            { iso: "2026-09-17", date: "17 September", body: "The court rules the 14 September arrests unlawful too and frees 12 protesters." },
            { iso: "2026-10-26", date: "26 October", body: "The Tirana prosecutor's office opens a criminal investigation into the eye injury and into possible disproportionate use of force." },
            { iso: "2026-10-29", date: "29 October", body: "An investigation by the Balkan Investigative Reporting Network (BIRN) counts at least 16 protesters and citizens injured between 17 and 24 October." },
            { iso: "2026-10-30", date: "30 October", body: "Police announce seven officers suspended and under investigation." },
          ],
        },
        {
          title: "What is asked for",
          items: [
            { iso: "2026-10-18", date: "18 October", body: "97 diaspora academics call for an independent inquiry into police violence." },
            { iso: "2026-11-05", date: "5 November", body: "The EU ambassador says reports of disproportionate force against journalists must be addressed as a priority." },
            { iso: "2026-11-10", date: "10 November", body: "MEP Andrey Kovatchev calls for alleged disproportionate police force to be investigated, as well as violence and property damage by protesters." },
            { iso: "2026-11-21", date: "21 November", body: "The movement asks for an independent investigation into the violence and says it will not enter talks with Rama." },
          ],
        },
      ],
      bothSides:
        "Some protests also saw violence by protesters: stones, pyrotechnics, Molotov cocktails and fires at institutions. The daily notes record these too, along with the officers injured.",
      safetyCta: "Safety and your rights",
      latestDay: "The latest day on Pulsi",
    },
    causes: {
      title: "Beyond Zvërnec, the protest gathered up long-standing grievances",
      topics: [
        "Corruption and the abuse of public funds",
        "Misgovernance and lack of accountability",
        "Health care and education",
        "Natural and cultural heritage",
        "Youth emigration and depopulation",
        "Poverty and rising prices",
        "Political representation and democracy",
        "No prospects for the future",
        "Lack of justice and protection of rights",
        "Unchecked privatization laws, such as Law 21/2024",
        "The arrogance of power",
        "How hard it is to contribute to the homeland",
      ],
      cta: "See the government case files",
      sister: "More at Flamingo Revolution (in Albanian)",
    },
  },
};
