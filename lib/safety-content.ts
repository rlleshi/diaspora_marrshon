import { WHATSAPP_INVITE_URL, type Locale } from "@/lib/content";

export type SafetyTopicId =
  | "pergatitja"
  | "siguria"
  | "ndalimi"
  | "ndihma"
  | "kontaktet"
  | "dokumentimi";

/**
 * Step text carries two bits of inline markup, rendered by the safety page:
 * **bold** for the words to catch at a glance, and [label](href) for a link.
 */
export type SafetySubsection = {
  /** the topic's own jump list links to it */
  id: string;
  title: string;
  /**
   * Default: what to do beside what not to do. "sequence" keeps the steps in order,
   * "kit" is a packing list, "law" pairs each source with what it says.
   */
  layout?: "sequence" | "kit" | "law";
  /** a leading "!" marks something not to do */
  steps: string[];
};

export type SafetyContact = {
  tag: string;
  name: string;
  body: string;
  phone: string;
  link?: { label: string; href: string };
};

export type SafetyContactGroup = {
  id: string;
  title: string;
  contacts: SafetyContact[];
  /** a box under the group's cards, for help that has no number */
  note?: { title: string; body: string };
};

export type SafetyTopic = {
  id: SafetyTopicId;
  kicker: string;
  title: string;
  /** one line under the topic title */
  lead: string;
  /** one line on the quick-pick card */
  summary: string;
  /** a short paragraph under the topic heading */
  intro?: string;
  /** text stays in Albanian (it is said to Albanian police); English adds a translation */
  phrase?: { label: string; text: string; translation?: string };
  /** the numbers to remember, above the details */
  facts?: Array<{ value: string; label: string }>;
  subsections?: SafetySubsection[];
  /** confirmed lines first (the state line, offers reported by the press), then the community list */
  contacts?: {
    confirmed: SafetyContact[];
    unverified: { title: string; body: string };
    groups: SafetyContactGroup[];
  };
  alert?: string;
};

/** The short videos, in order: public/safety/<id>.mp4 with a still of the same name. */
export const safetyVideos = [
  { id: "para-se-te-shkosh", length: "1:07" },
  { id: "siguria-e-telefonit", length: "1:23" },
  { id: "maskat", length: "1:20" },
  { id: "gazi-lotsjelles", length: "1:09" },
  { id: "autoboti-me-uje", length: "1:33" },
  { id: "canta-e-ndihmes-se-pare", length: "0:23" },
] as const;

export type SafetyVideoId = (typeof safetyVideos)[number]["id"];

type SafetyPageContent = {
  altLangHref: string;
  hero: {
    kicker: string;
    title: string;
    lead: string;
    note: string;
  };
  /** the strip of short videos under the title; they are spoken and captioned in Albanian */
  videos: {
    title: string;
    play: string;
    close: string;
    previous: string;
    next: string;
    titles: Record<SafetyVideoId, string>;
  };
  /** beside the title: the emergency number and the sections needed in a hurry */
  urgent: {
    title: string;
    call: string;
    links: Array<{ href: string; label: string }>;
  };
  /** ask: the link that opens the site chatbot */
  quick: { kicker: string; title: string; body: string; ask: string };
  labels: { do: string; dont: string };
  topics: SafetyTopic[];
  footer: string;
};

export const safetyPageContent: Record<Locale, SafetyPageContent> = {
  sq: {
    altLangHref: "/en/siguria",
    hero: {
      kicker: "Udhëzues praktik",
      title: "Siguria në protestë. Të drejtat e tua.",
      lead: "Udhëzime të shkurtra për protestën: çfarë të marrësh me vete, si të kujdesesh për veten e të tjerët dhe cilat janë të drejtat e tua.",
      note: "Ky material është përgatitur për orientim praktik. Për këshilla ligjore kërko avokat; për urgjenca mjekësore telefono 127.",
    },
    videos: {
      title: "Udhëzuesi në video",
      play: "Luaj videon",
      close: "Mbyll",
      previous: "E mëparshmja",
      next: "Tjetra",
      titles: {
        "para-se-te-shkosh": "Para se të shkosh",
        "siguria-e-telefonit": "Siguria e telefonit",
        maskat: "Maskat kundër gazit",
        "gazi-lotsjelles": "Gazi lotsjellës",
        "autoboti-me-uje": "Autoboti me ujë",
        "canta-e-ndihmes-se-pare": "Çanta e ndihmës së parë",
      },
    },
    urgent: {
      title: "Ndihmë tani",
      call: "Urgjenca mjekësore",
      links: [
        { href: "#ndalimi", label: "Më ndaloi policia" },
        { href: "#gazi", label: "Më zuri gazi lotsjellës" },
        { href: "#gjakderdhja", label: "Dikush po humbet gjak" },
        { href: "#frymemarrja", label: "Dikush nuk reagon" },
        { href: "#kontaktet", label: "Më duhet avokat" },
      ],
    },
    quick: {
      kicker: "Në këtë faqe",
      title: "Zgjidh një temë",
      body: "Nga përgatitja para protestës deri te dokumentimi pas saj. Lexoji para se të dalësh.",
      ask: "Pyet Flamingon për të drejtat e tua",
    },
    labels: { do: "Bëj", dont: "Mos bëj" },
    topics: [
      {
        id: "pergatitja",
        kicker: "Para protestës",
        title: "Përgatitu para se të dalësh",
        lead: "Duhet të kesh një plan për çdo situatë.",
        summary: "Çfarë të marrësh me vete dhe si të përgatitesh sa më mirë.",
        subsections: [
          {
            id: "plani",
            title: "Shko i përgatitur",
            steps: [
              "!**Mos qëndro vetëm.**",
              `Shko me njerëz që njeh ose bashkohu me një grup në protestë. Nëse s’ke me kë të shkosh, [shkruaj në WhatsApp](${WHATSAPP_INVITE_URL}) për të gjetur një grup.`,
              "Njofto një familjar se ku do të jesh dhe mbaje të informuar nëse ndryshon vendndodhje.",
              "Cakto një pikë takimi me shokët në rast se ndaheni.",
              "**Shkruaj në letër** numrin e një familjari dhe të një avokati. Policia mund të ta marrë telefonin ose mund të të mbarojë bateria.",
            ],
          },
          {
            id: "veshja",
            title: "Vishu për mbrojtje",
            steps: [
              "**Mbulo sa më shumë lëkurë**: mëngë të gjata, doreza, kokore. Mbulo tatuazhet dhe hiq bizhuteritë.",
              "!**Mos përdor makijazh**, kremra me bazë vaji apo vazelinë mbi lëkurën që mund të ekspozohet: e mbajnë gazin mbi lëkurë.",
              "!**Mos vendos lente kontakti.**",
              "Lidh flokët dhe shmang aksesorët që mund të tërhiqen.",
              "**Maska N95 nuk mbron nga gazi lotsjellës**, por është më mirë se asgjë; maska kundërgaz mbron më shumë. Vendose vetëm kur hidhet gaz: ligji ndalon fshehjen e identitetit në tubime.",
              "**Mbro sytë** me syze noti ose syze mbrojtëse. Në mot të ftohtë ose me shi, vish një xhup kundër shiut mbi rroba të ngrohta.",
            ],
          },
          {
            id: "canta",
            title: "Merri me vete",
            layout: "kit",
            steps: [
              "Ujë të pijshëm dhe **solucion fiziologjik steril** për shpëlarjen e syve, diku ku i arrin lehtë.",
              "Doreza pa lateks, garza sterile, fasha dhe leukoplast.",
              "Telefon të karikuar dhe power bank, një dokument identifikimi, ilaçet që të duhen, pak para dhe rroba rezervë në një qese.",
            ],
          },
          {
            id: "telefoni",
            title: "Siguro telefonin",
            steps: [
              "Vendos një kod të fortë dhe **çaktivizo Face ID dhe gjurmën e gishtit** përpara protestës.",
              "Kufizo njoftimet që shfaqen në ekranin e kyçur.",
              "!Mos e shpërnda vendndodhjen publikisht, vetëm me njerëz të besuar.",
            ],
          },
        ],
        alert:
          "Kujdes: pajisjet mbrojtëse nuk e bëjnë të sigurt ekspozimin ndaj gazit. Zgjedhja më e sigurt është të largohesh nga burimi.",
      },
      {
        id: "siguria",
        kicker: "Gjatë protestës",
        title: "Largohu nga rreziku",
        lead: "Qëndro me grupin. Mos lejo të mbetesh i bllokuar.",
        summary: "Si të qëndrosh me grupin dhe të largohesh nëse situata tensionohet.",
        subsections: [
          {
            id: "turma",
            title: "Në turmë",
            steps: [
              "Mbaj hapësirë për të lëvizur dhe **mos u fut në vende pa dalje**. Di paraprakisht nga mund të largohesh.",
              "**Mbaj të paktën 3 metra distancë** nga radhët e policisë. Nëse afrohen, largohu.",
              "Nëse ndahesh nga të tjerët, shko te pika e takimit vetëm kur është e sigurt.",
              "!Mos u bëj pjesë e përshkallëzimit të dhunës.",
              "Ndihmo të tjerët pa vënë veten në rrezik.",
            ],
          },
          {
            id: "dhuna",
            title: "Nëse sheh dhunë ose një të lënduar",
            steps: [
              "**Shiko së pari rrezikun për veten.**",
              "!Mos hyr në gaz, flakë apo përleshje pa mbrojtje.",
              "!**Mos prek bombolat e gazit** apo objekte të dyshimta.",
              "Për gjakderdhje të rëndë, shtyp fort mbi plagë dhe **telefono 127**. Për të tjerat, shiko [ndihmën e parë](#ndihma).",
              "Dokumento dhunën vetëm kur je i sigurt.",
            ],
          },
        ],
        alert:
          "Kujdes: nëse policia të ka ndaluar ose arrestuar, mos provo të largohesh me forcë dhe mos bëj rezistencë fizike. Kërko avokat.",
      },
      {
        id: "ndalimi",
        kicker: "Nëse të ndalon policia",
        title: "Mos bëj deklarata pa avokat",
        lead: "Kërko arsyen e ndalimit. Kërko avokatin. Kërko të njoftohet familja.",
        summary: "Të drejtat ligjore dhe veprimet e para.",
        facts: [
          { value: "5 orë", label: "kohëzgjatja maksimale e ndalimit të përkohshëm policor" },
          { value: "48 orë", label: "afati për të dalë para gjyqtarit, nëse je arrestuar ose ndaluar për vepër penale" },
        ],
        intro:
          "Të gjithë e dimë se Shqipëria ka probleme me sundimin e ligjit. Megjithatë, ajo mbetet shtet ligjor: autoritetet, sidomos policia, janë të detyruara t'u përmbahen ligjeve. Prandaj kush i njeh ligjet ka një avantazh. Sa më mirë t'i njohim të drejtat që na garantojnë Kushtetuta dhe ligjet, aq më pak gjasa ka që të na shkelen.",
        phrase: {
          label: "Thuaje qartë",
          text: "“Dua të di arsyen e ndalimit. Kërkoj të njoftoj familjen dhe të komunikoj me avokatin tim. Nuk bëj deklarata pa praninë e avokatit.”",
        },
        subsections: [
          {
            id: "hapat",
            title: "Çfarë të bësh",
            steps: [
              "Ruaj qetësinë dhe **mos bëj rezistencë fizike**.",
              "**Kërko të telefonosh avokatin ose një familjar.** Nëse nuk të lejojnë ta bësh vetë, kërko që policia të njoftojë familjen.",
              "!**Mos jep deklarata** për ngjarjen pa u këshilluar me avokatin.",
              "Jep vetëm të dhënat e identitetit që kërkohen me ligj.",
              "!**Mos nënshkruaj** asgjë që nuk e kupton. Kërko ta lexosh dhe të këshillohesh me avokatin.",
              "Nëse je lënduar, thuaj: “**Kam nevojë për ndihmë mjekësore**” dhe kërko që lëndimet të shënohen.",
              "Kërko identifikimin e punonjësit dhe mbaj mend kohën, vendin dhe numrat identifikues, nëse është e sigurt.",
              "**Shëno orën kur të ndaluan** dhe në fund kërko kopjen e procesverbalit.",
              "Nëse nuk ke avokat, shiko [listën e avokatëve falas](#kontaktet).",
            ],
          },
          {
            id: "ligji",
            title: "Çfarë thotë ligji",
            layout: "law",
            steps: [
              "**Ligji për Policinë e Shtetit, neni 10:** polici duhet të identifikohet para se të marrë një masë ndaj teje.",
              "**Po ky ligj, neni 19:** ndalimi i përkohshëm policor zgjat maksimumi 5 orë dhe koha fillon kur të ndalojnë, jo kur mbërrin në komisariat. Ke të drejtë për një kopje të procesverbalit: këmbëngul ta marrësh para se të largohesh nga komisariati.",
              "**Kushtetuta, neni 28:** të njoftohesh menjëherë, në një gjuhë që e kupton, për arsyen dhe akuzën, të mos bësh deklarata dhe të komunikosh menjëherë me avokatin. Nëse je arrestuar ose ndaluar për vepër penale, duhet të dalësh para gjyqtarit brenda 48 orëve. Këmbëngul në këto të drejta: të dhënat e identitetit duhet t'i japësh, por për pyetje të tjera mund t'i thuash policisë me qetësi se i di të drejtat e tua dhe kërkon që të zbatohen.",
              "**Kushtetuta, neni 31:** nëse nuk ke mjete për avokat, ke të drejtë për mbrojtje falas në procesin penal.",
              "**Kodi i Procedurës Penale, neni 255:** policia duhet të njoftojë pa vonesë familjen, me pëlqimin tënd.",
              "**Nën 18 vjeç:** policia duhet të njoftojë familjen dhe nuk duhet të të pyesë pa praninë e avokatit dhe të psikologut.",
            ],
          },
        ],
        alert:
          "Kujdes: ndalimi i përkohshëm policor (deri në 5 orë) dhe arrestimi për vepër penale (para gjyqtarit brenda 48 orëve) kanë statuse juridike të ndryshme. Ruaj një numër avokati në letër përpara se të dalësh.",
      },
      {
        id: "ndihma",
        kicker: "Ndihma e parë",
        title: "Vepro menjëherë",
        lead: "Mbro veten. Ndal dëmtimin. Kërko ndihmë sipas rëndesës.",
        summary: "Si të ndihmosh dikë që ka nevojë për ndihmë mjekësore.",
        subsections: [
          {
            id: "frymemarrja",
            title: "Personi nuk reagon ose nuk merr frymë normalisht",
            layout: "sequence",
            steps: [
              "Kontrollo nëse reagon dhe shiko frymëmarrjen për jo më shumë se 10 sekonda.",
              "Nëse nuk merr frymë normalisht ose vetëm gulçon, **telefono 127**, kërko një defibrilator dhe **fillo shtypjet e kraharorit**: në mes të kraharorit, 100 deri në 120 në minutë.",
              "Nëse merr frymë normalisht dhe nuk dyshon për traumë, vendose në **pozicionin anësor të sigurisë** dhe ndiqe.",
            ],
          },
          {
            id: "gjakderdhja",
            title: "Gjakderdhje dhe plagë",
            layout: "sequence",
            steps: [
              "**Shtyp fort dhe pa ndërprerje** drejtpërdrejt mbi plagë me garzë ose leckë të pastër.",
              "Gjakderdhje e rëndë ose që nuk ndalet: **telefono 127**.",
              "!**Mos hiq objektet e ngulura** në plagë; shtyp rreth tyre.",
              "Plagët e vogla shpëlaji me ujë të pastër dhe mbuloji me garzë sterile.",
            ],
          },
          {
            id: "gazi",
            title: "Gaz lotsjellës · sytë dhe frymëmarrja",
            layout: "sequence",
            steps: [
              "**Largohu menjëherë** drejt ajrit të pastër dhe (nëse mundesh) drejt një vendi më të lartë: gazi qëndron afër tokës.",
              "!**Mos i fërko sytë.**",
              "Shpëlaji me ujë të pastër ose solucion fiziologjik për 10 deri në 15 minuta.",
              "Hiq lentet e kontaktit dhe mos i vendos përsëri.",
              "Kur je i sigurt, **hiq rrobat e ndotura pa i kaluar mbi kokë**, mbylli në një qese dhe laj lëkurën me ujë dhe sapun.",
              "!**Mos hidh qumësht, vajra apo përzierje shtëpiake** në sy.",
              "Për vështirësi në frymëmarrje, dhimbje të fortë të syrit ose shikim të turbullt që nuk kalon, **kërko ndihmë mjekësore**.",
            ],
          },
          {
            id: "koka",
            title: "Goditje në kokë ose qafë",
            layout: "sequence",
            steps: [
              "**Mbro kokën dhe qafën** me krahë ndërsa largohesh nga rreziku.",
              "Nëse dyshon për dëmtim të qafës ose shtyllës kurrizore, **mos e lëviz personin**, përveçse kur rrezikohet jeta.",
              "Humbje e vetëdijes, të vjella, konfuzion, kriza ose vështirësi në të folur: kërko urgjencë mjekësore.",
            ],
          },
          {
            id: "djegia",
            title: "Djegie nga zjarri",
            layout: "sequence",
            steps: [
              "Nëse rrobat marrin flakë: **ndalo, shtrihu, mbulo fytyrën dhe rrotullohu**.",
              "Ftohe djegien me ujë të rrjedhshëm të freskët **për 20 minuta**.",
              "!Mos përdor akull, vaj, gjalpë ose kremra.",
              "Hiq bizhuteritë dhe rrobat pranë djegies, por **mos tërhiq asgjë që është ngjitur në lëkurë** dhe mos çaj flluskat. Mbuloje lirshëm me film plastik të pastër.",
              "**Kërko trajtim urgjent** për djegie të mëdha ose të thella, në fytyrë, duar, qafë ose zona intime.",
            ],
          },
          {
            id: "kimike",
            title: "Djegie kimike",
            layout: "sequence",
            steps: [
              "Me doreza nëse mundesh, hiq rrobat e ndotura. Pluhurin e thatë fshije me kujdes përpara se ta shpëlash.",
              "Shpëlaj me shumë ujë **për të paktën 20 minuta**. Në sy: mbaj qepallat hapur dhe shpëlaj 15 deri në 20 minuta.",
              "!Mos vendos asnjë substancë mbi lëkurë.",
              "**Kërko vlerësim në spital**.",
            ],
          },
          {
            id: "tymi",
            title: "Tym",
            layout: "sequence",
            steps: [
              "Largohu menjëherë në ajër të pastër.",
              "Kërko vlerësim mjekësor për zë të ngjirur, vështirësi në frymëmarrje, djegie në fytyrë ose blozë në gojë e hundë. **Simptomat mund të vijnë më vonë**, sidomos me astmë.",
            ],
          },
        ],
        alert:
          "Kujdes: telefono 127 për vështirësi në frymëmarrje, gjakderdhje të rëndë, humbje të vetëdijes, djegie të rënda ose trauma serioze. Mos e vono ndihmën nga frika e autoriteteve.",
      },
      {
        id: "kontaktet",
        kicker: "Kontakte falas",
        title: "Avokatë · Mjekë · Pajisje",
        lead: "Ruaji numrat përpara protestës. Pyet nëse shërbimi është ende aktiv.",
        summary: "Ndihmë juridike, mjekësore dhe psikologjike falas.",
        contacts: {
          confirmed: [],
          unverified: {
            title: "Listë e pakonfirmuar",
            body: "Numrat më poshtë janë ndarë në rrjete sociale. Nuk i kemi verifikuar.",
          },
          groups: [
            {
              id: "avokate",
              title: "Avokatë",
              contacts: [
                {
                  tag: "Avokate · falas",
                  name: "Enida Kaziu",
                  body: "Ndihmë juridike falas gjatë marrjes në pyetje dhe përfaqësim në prokurori.",
                  phone: "069 47 99 436",
                },
                {
                  tag: "Avokate",
                  name: "Irena Dule",
                  body: "Ndihmë ligjore për personat e shoqëruar gjatë protestës. Avokatin mund ta zgjedhë vetë personi i shoqëruar ose familja.",
                  phone: "068 204 7471",
                },
                {
                  tag: "Avokat",
                  name: "Dorian Matlija",
                  body: "Ndihmë ligjore për personat e shoqëruar gjatë protestës. Avokatin mund ta zgjedhë vetë personi i shoqëruar ose familja.",
                  phone: "069 940 8875",
                },
                {
                  tag: "Avokat",
                  name: "Dhimitër Zguro",
                  body: "Ndihmë ligjore për personat e shoqëruar gjatë protestës. Avokatin mund ta zgjedhë vetë personi i shoqëruar ose familja.",
                  phone: "069 640 3501",
                },
                {
                  tag: "Avokate",
                  name: "Xhesika Shehaj",
                  body: "Ndihmë ligjore për personat e shoqëruar gjatë protestës. Avokatin mund ta zgjedhë vetë personi i shoqëruar ose familja.",
                  phone: "068 361 2906",
                },
                {
                  tag: "Avokate",
                  name: "Arta Danaj",
                  body: "Ndihmë ligjore për personat e shoqëruar gjatë protestës. Avokatin mund ta zgjedhë vetë personi i shoqëruar ose familja.",
                  phone: "069 202 0286",
                },
                {
                  tag: "Avokat · falas",
                  name: "Edison Halili",
                  body: "Ndihmë juridike falas për protestuesit.",
                  phone: "069 677 3126",
                },
                {
                  tag: "Avokate · falas",
                  name: "Anxhela Lami",
                  body: "Ndihmë juridike falas për protestuesit.",
                  phone: "068 806 5055",
                },
                {
                  tag: "Avokat · falas",
                  name: "Emanuel Limçi",
                  body: "Ndihmë juridike falas për protestuesit.",
                  phone: "067 637 5499",
                },
                {
                  tag: "Avokate · falas",
                  name: "Gjystina Golloshi",
                  body: "Ndihmë juridike falas për protestuesit.",
                  phone: "068 608 9487",
                },
                {
                  tag: "Avokate · falas",
                  name: "Ida Caca",
                  body: "Ndihmë juridike falas për protestuesit.",
                  phone: "069 601 5413",
                },
                {
                  tag: "Avokate · falas",
                  name: "Brikena Kasmi",
                  body: "Ndihmë juridike falas për protestuesit.",
                  phone: "068 201 0106",
                },
                {
                  tag: "Avokat · falas",
                  name: "Kristal Shytani",
                  body: "Ndihmë juridike falas për protestuesit.",
                  phone: "069 602 1555",
                },
                {
                  tag: "Avokat · falas",
                  name: "Lulëzim Tanushi",
                  body: "Ndihmë juridike falas për protestuesit.",
                  phone: "069 774 4572",
                },
                {
                  tag: "Avokat",
                  name: "Redi Shima",
                  body: "Asistencë ligjore falas 24/7 për studentët dhe të miturit që ndalohen nga policia.",
                  phone: "069 688 1469",
                  link: { label: "@avokat_redi_shima", href: "https://www.instagram.com/avokat_redi_shima/" },
                },
              ],
            },
            {
              id: "mjeke",
              title: "Ndihmë mjekësore",
              contacts: [
                {
                  tag: "Mjekësi · 24/7",
                  name: "Albanian Medical Clinic",
                  body: "Trajtim mjekësor falas për protestuesit e lënduar: mjekime, qepje plagësh, serume dhe mundësi transporti.",
                  phone: "068 24 77 367",
                },
              ],
              note: {
                title: "Vullnetare me shami të kuqe",
                body: "Në protestë ka vajza me shami të kuqe që shpërndajnë ujë e solucion fiziologjik dhe japin ndihmë të parë pa pagesë. Lidhja e tyre me Kryqin e Kuq nuk është verifikuar. Pyet për identifikim dhe mos e zëvendëso 127 në raste të rënda.",
              },
            },
            {
              id: "psikologe",
              title: "Mbështetje psikologjike",
              contacts: [
                {
                  tag: "Psikologji · falas",
                  name: "Elida Kërçyku",
                  body: "Mbështetje psikologjike falas, edhe në emergjenca.",
                  phone: "067 57 47 365",
                },
              ],
            },
            {
              id: "pajisje",
              title: "Solucion fiziologjik dhe maska",
              contacts: [
                {
                  tag: "Furnizime falas",
                  name: "Rrjeti ASAN",
                  body: "Solucion fiziologjik dhe maska mjekësore falas.",
                  phone: "069 36 34 332",
                },
                {
                  tag: "Farmaci",
                  name: "Dante Pharma",
                  body: "Solucion fiziologjik, maska dhe pika sysh me acid hialuronik. Pikat nuk janë për shpëlarjen e gazit nga sytë.",
                  phone: "068 31 37 804",
                },
              ],
            },
          ],
        },
        alert:
          "Kujdes: këta numra nuk janë shërbime emergjente. Për rrezik për jetën, telefono 127.",
      },
      {
        id: "dokumentimi",
        kicker: "Pas protestës",
        title: "Dokumento. Mbro privatësinë.",
        lead: "Ruaj faktet pa ekspozuar protestuesit e tjerë.",
        summary: "Si të dokumentosh shkeljet dhe të mbrosh sigurinë digjitale.",
        subsections: [
          {
            id: "prova",
            title: "Nëse ke parë ose përjetuar dhunë",
            steps: [
              "Shëno orën, vendin, çfarë ndodhi, dëshmitarët dhe çdo shenjë identifikuese.",
              "Ruaj fotot, videot origjinale dhe dokumentet mjekësore pa i redaktuar, me një **kopje rezervë** në vend të sigurt.",
              "!**Mos publiko fytyra, emra apo vendndodhje** të të tjerëve pa pëlqimin e tyre, sidomos të të miturve.",
              "Këshillohu me avokat për ankimin.",
              "!Mos u mbështet vetëm te postimet në rrjete sociale.",
              `Diaspora përgatit raporte për shkeljet e të drejtave të njeriut gjatë protestave dhe ua dërgon institucioneve evropiane. Në [grupin e diasporës në WhatsApp](${WHATSAPP_INVITE_URL}) mund të gjesh njerëz që merren me to. Materialet dërgoji **vetëm privatisht**, jo në grup; për ato ku shfaqen të tjerë, kërko më parë pëlqimin e tyre.`,
            ],
          },
        ],
      },
    ],
    footer: "Për sigurinë e protestuesve.",
  },
  en: {
    altLangHref: "/siguria",
    hero: {
      kicker: "Practical guide",
      title: "Safety at the protest. Your rights.",
      lead: "Short guidance for the protest: what to bring, how to look after yourself and others, and what your rights are.",
      note: "This material is for practical orientation. For legal advice, ask a lawyer; for medical emergencies, call 127.",
    },
    videos: {
      title: "The guide in short videos (in Albanian)",
      play: "Play video",
      close: "Close",
      previous: "Previous",
      next: "Next",
      titles: {
        "para-se-te-shkosh": "Before you go",
        "siguria-e-telefonit": "Phone security",
        maskat: "Masks against gas",
        "gazi-lotsjelles": "Tear gas",
        "autoboti-me-uje": "Water cannon",
        "canta-e-ndihmes-se-pare": "First-aid kit",
      },
    },
    urgent: {
      title: "Help now",
      call: "Medical emergency",
      links: [
        { href: "#ndalimi", label: "The police stopped me" },
        { href: "#gazi", label: "I was hit by tear gas" },
        { href: "#gjakderdhja", label: "Someone is bleeding" },
        { href: "#frymemarrja", label: "Someone is unresponsive" },
        { href: "#kontaktet", label: "I need a lawyer" },
      ],
    },
    quick: {
      kicker: "On this page",
      title: "Pick a topic",
      body: "From getting ready before the protest to documenting what you saw afterwards. Read them before you go.",
      ask: "Ask Flamingo about your rights",
    },
    labels: { do: "Do", dont: "Don't" },
    topics: [
      {
        id: "pergatitja",
        kicker: "Before the protest",
        title: "Get ready before you go",
        lead: "Have a plan for every situation.",
        summary: "What to bring and how to prepare as well as you can.",
        subsections: [
          {
            id: "plani",
            title: "Go prepared",
            steps: [
              "!**Don't go alone.**",
              `Go with people you know or join a group at the protest. If you have no one to go with, [write to us on WhatsApp](${WHATSAPP_INVITE_URL}) to find a group.`,
              "Tell a family member where you will be and keep them updated if you move.",
              "Agree on a meeting point with your friends in case you get separated.",
              "**Write on paper** a family member's and a lawyer's number. The police may take your phone, or its battery may die.",
            ],
          },
          {
            id: "veshja",
            title: "Dress for protection",
            steps: [
              "**Cover as much skin as you can**: long sleeves, gloves, a hood. Cover tattoos and take off jewellery.",
              "!**No make-up**, oil-based creams or Vaseline on skin that may be exposed: they hold the gas on your skin.",
              "!**Don't wear contact lenses.**",
              "Tie your hair back and avoid accessories that can be grabbed.",
              "**An N95 mask does not protect against tear gas**, but it is better than nothing; a gas mask protects more. Put it on only when gas is fired: the law bans hiding your identity at gatherings.",
              "**Protect your eyes** with swimming goggles or safety goggles. In cold or wet weather, wear a waterproof jacket over warm layers.",
            ],
          },
          {
            id: "canta",
            title: "Bring with you",
            layout: "kit",
            steps: [
              "Drinking water and **sterile saline** for rinsing your eyes, somewhere easy to reach.",
              "Non-latex gloves, sterile gauze, bandages and plasters.",
              "A charged phone and a power bank, an ID, any medicines you need, a little cash and spare clothes in a bag.",
            ],
          },
          {
            id: "telefoni",
            title: "Secure your phone",
            steps: [
              "Set a strong passcode and **turn off Face ID and fingerprint unlock** before the protest.",
              "Limit the notifications shown on your lock screen.",
              "!Don't share your location publicly, only with people you trust.",
            ],
          },
        ],
        alert:
          "Careful: protective gear does not make gas exposure safe. The safest choice is to get away from the source.",
      },
      {
        id: "siguria",
        kicker: "During the protest",
        title: "Get away from danger",
        lead: "Stay with your group. Don't let yourself get trapped.",
        summary: "How to stay with your group and leave if things get tense.",
        subsections: [
          {
            id: "turma",
            title: "In the crowd",
            steps: [
              "Keep room to move and **don't go into places with no way out**. Know your ways out in advance.",
              "**Keep at least 3 metres** from police lines. If they come closer, move away.",
              "If you get separated, go to the meeting point only when it is safe.",
              "!Don't become part of an escalation of violence.",
              "Help others without putting yourself at risk.",
            ],
          },
          {
            id: "dhuna",
            title: "If you see violence or someone hurt",
            steps: [
              "**Check the danger to yourself first.**",
              "!Don't walk into gas, fire or a fight without protection.",
              "!**Don't touch gas canisters** or suspicious objects.",
              "For heavy bleeding, press hard on the wound and **call 127**. For anything else, see [first aid](#ndihma).",
              "Document violence only when you are safe.",
            ],
          },
        ],
        alert:
          "Careful: if the police have detained or arrested you, don't try to get away by force and don't resist physically. Ask for a lawyer.",
      },
      {
        id: "ndalimi",
        kicker: "If the police stop you",
        title: "No statements without a lawyer",
        lead: "Ask for the reason. Ask for your lawyer. Ask for your family to be told.",
        summary: "Your legal rights and the first steps.",
        facts: [
          { value: "5 hours", label: "the longest temporary police holding" },
          { value: "48 hours", label: "the limit for being brought before a judge, if arrested or detained over a criminal offence" },
        ],
        intro:
          "We all know Albania has problems with the rule of law. Even so, it remains a state governed by law: the authorities, and the police above all, are bound to follow the law. So knowing the law gives you an advantage. The better we know the rights the Constitution and the law guarantee us, the less likely they are to be violated.",
        phrase: {
          label: "Say it clearly",
          text: "“Dua të di arsyen e ndalimit. Kërkoj të njoftoj familjen dhe të komunikoj me avokatin tim. Nuk bëj deklarata pa praninë e avokatit.”",
          translation:
            "I want to know why I am being held. I ask to notify my family and to speak to my lawyer. I will not make any statement without my lawyer present.",
        },
        subsections: [
          {
            id: "hapat",
            title: "What to do",
            steps: [
              "Stay calm and **don't resist physically**.",
              "**Ask to call your lawyer or a family member.** If they won't let you do it yourself, ask the police to notify your family.",
              "!**Don't give a statement** about what happened without speaking to your lawyer.",
              "Give only the identity details the law requires.",
              "!**Don't sign** anything you don't understand. Ask to read it and to speak to your lawyer.",
              "If you are hurt, say: “**Kam nevojë për ndihmë mjekësore**” (I need medical help) and ask for your injuries to be recorded.",
              "Ask for the officer's identification and remember the time, the place and any ID numbers, if it is safe.",
              "**Note the time you were stopped** and at the end ask for a copy of the police report (procesverbal).",
              "If you don't have a lawyer, see [the list of free lawyers](#kontaktet).",
            ],
          },
          {
            id: "ligji",
            title: "What the law says",
            layout: "law",
            steps: [
              "**State Police Law, Article 10:** an officer must identify themselves before taking any measure against you.",
              "**Same law, Article 19:** temporary police holding lasts at most 5 hours, and the clock starts when you are stopped, not when you reach the station. You are entitled to a copy of the police report (procesverbal): insist on getting it before you leave the station.",
              "**Constitution, Article 28:** you must be told at once, in a language you understand, why you are held and what you are accused of; you do not have to make any statement, and you can contact a lawyer immediately. If you are arrested or detained over a criminal offence, you must be brought before a judge within 48 hours. Insist on these rights: you must give your identity details, but to any other question you can calmly tell the police that you know your rights and want them respected.",
              "**Constitution, Article 31:** if you cannot afford a lawyer, you are entitled to free defence in criminal proceedings.",
              "**Code of Criminal Procedure, Article 255:** the police must notify your family without delay, with your consent.",
              "**Under 18:** the police must notify your family and must not question you without a lawyer and a psychologist present.",
            ],
          },
        ],
        alert:
          "Careful: temporary police holding (up to 5 hours) and arrest over a criminal offence (before a judge within 48 hours) are different legal situations. Keep a lawyer's number on paper before you go out.",
      },
      {
        id: "ndihma",
        kicker: "First aid",
        title: "Act at once",
        lead: "Protect yourself. Stop the harm. Get help as serious as the injury.",
        summary: "How to help someone who needs medical help.",
        subsections: [
          {
            id: "frymemarrja",
            title: "Unresponsive or not breathing normally",
            layout: "sequence",
            steps: [
              "Check whether they respond and look for breathing for no more than 10 seconds.",
              "If they are not breathing normally or only gasping, **call 127**, ask for a defibrillator and **start chest compressions**: centre of the chest, 100 to 120 a minute.",
              "If they breathe normally and you don't suspect trauma, put them in the **recovery position** and keep watching them.",
            ],
          },
          {
            id: "gjakderdhja",
            title: "Bleeding and wounds",
            layout: "sequence",
            steps: [
              "**Press hard and without letting go** directly on the wound with gauze or a clean cloth.",
              "Heavy bleeding, or bleeding that won't stop: **call 127**.",
              "!**Don't pull out objects stuck** in a wound; press around them.",
              "Rinse small wounds with clean water and cover them with sterile gauze.",
            ],
          },
          {
            id: "gazi",
            title: "Tear gas · eyes and breathing",
            layout: "sequence",
            steps: [
              "**Get away at once** to fresh air and, if you can, to higher ground: the gas stays close to the ground.",
              "!**Don't rub your eyes.**",
              "Rinse them with clean water or saline for 10 to 15 minutes.",
              "Take out contact lenses and don't put them back in.",
              "Once you are safe, **take off contaminated clothes without pulling them over your head**, seal them in a bag and wash your skin with soap and water.",
              "!**No milk, oils or home remedies** in your eyes.",
              "For trouble breathing, severe eye pain or blurred vision that doesn't clear, **get medical help**.",
            ],
          },
          {
            id: "koka",
            title: "Blows to the head or neck",
            layout: "sequence",
            steps: [
              "**Protect your head and neck** with your arms as you get away from the danger.",
              "If you suspect a neck or spine injury, **don't move the person** unless their life is at risk.",
              "Loss of consciousness, vomiting, confusion, seizures or trouble speaking: get emergency medical help.",
            ],
          },
          {
            id: "djegia",
            title: "Burns from fire",
            layout: "sequence",
            steps: [
              "If clothes catch fire: **stop, drop, cover your face and roll**.",
              "Cool the burn under cool running water **for 20 minutes**.",
              "!No ice, oil, butter or creams.",
              "Take off jewellery and clothing near the burn, but **don't pull off anything stuck to the skin** and don't burst blisters. Cover it loosely with clean cling film.",
              "**Get urgent treatment** for large or deep burns, or burns on the face, hands, neck or genitals.",
            ],
          },
          {
            id: "kimike",
            title: "Chemical burns",
            layout: "sequence",
            steps: [
              "With gloves if you can, take off contaminated clothing. Brush dry powder off gently before rinsing.",
              "Rinse with plenty of water **for at least 20 minutes**. Eyes: hold the eyelids open and rinse for 15 to 20 minutes.",
              "!Don't put anything on the skin.",
              "**Get it checked at a hospital**.",
            ],
          },
          {
            id: "tymi",
            title: "Smoke",
            layout: "sequence",
            steps: [
              "Get to fresh air at once.",
              "Get a medical check for a hoarse voice, trouble breathing, burns on the face or soot in the mouth or nose. **Symptoms can come later**, especially with asthma.",
            ],
          },
        ],
        alert:
          "Careful: call 127 for trouble breathing, heavy bleeding, loss of consciousness, severe burns or serious trauma. Don't delay help out of fear of the authorities.",
      },
      {
        id: "kontaktet",
        kicker: "Free contacts",
        title: "Lawyers · Doctors · Supplies",
        lead: "Save the numbers before the protest. Ask whether the service is still running.",
        summary: "Free legal, medical and psychological help.",
        contacts: {
          confirmed: [],
          unverified: {
            title: "Unconfirmed list",
            body: "The numbers below were shared on social media. We have not verified them.",
          },
          groups: [
            {
              id: "avokate",
              title: "Lawyers",
              contacts: [
                {
                  tag: "Lawyer · free",
                  name: "Enida Kaziu",
                  body: "Free legal help during questioning and representation at the prosecutor's office.",
                  phone: "069 47 99 436",
                },
                {
                  tag: "Lawyer",
                  name: "Irena Dule",
                  body: "Legal help for people taken in during the protests. The person taken in or their family can choose the lawyer.",
                  phone: "068 204 7471",
                },
                {
                  tag: "Lawyer",
                  name: "Dorian Matlija",
                  body: "Legal help for people taken in during the protests. The person taken in or their family can choose the lawyer.",
                  phone: "069 940 8875",
                },
                {
                  tag: "Lawyer",
                  name: "Dhimitër Zguro",
                  body: "Legal help for people taken in during the protests. The person taken in or their family can choose the lawyer.",
                  phone: "069 640 3501",
                },
                {
                  tag: "Lawyer",
                  name: "Xhesika Shehaj",
                  body: "Legal help for people taken in during the protests. The person taken in or their family can choose the lawyer.",
                  phone: "068 361 2906",
                },
                {
                  tag: "Lawyer",
                  name: "Arta Danaj",
                  body: "Legal help for people taken in during the protests. The person taken in or their family can choose the lawyer.",
                  phone: "069 202 0286",
                },
                {
                  tag: "Lawyer · free",
                  name: "Edison Halili",
                  body: "Free legal help for protesters.",
                  phone: "069 677 3126",
                },
                {
                  tag: "Lawyer · free",
                  name: "Anxhela Lami",
                  body: "Free legal help for protesters.",
                  phone: "068 806 5055",
                },
                {
                  tag: "Lawyer · free",
                  name: "Emanuel Limçi",
                  body: "Free legal help for protesters.",
                  phone: "067 637 5499",
                },
                {
                  tag: "Lawyer · free",
                  name: "Gjystina Golloshi",
                  body: "Free legal help for protesters.",
                  phone: "068 608 9487",
                },
                {
                  tag: "Lawyer · free",
                  name: "Ida Caca",
                  body: "Free legal help for protesters.",
                  phone: "069 601 5413",
                },
                {
                  tag: "Lawyer · free",
                  name: "Brikena Kasmi",
                  body: "Free legal help for protesters.",
                  phone: "068 201 0106",
                },
                {
                  tag: "Lawyer · free",
                  name: "Kristal Shytani",
                  body: "Free legal help for protesters.",
                  phone: "069 602 1555",
                },
                {
                  tag: "Lawyer · free",
                  name: "Lulëzim Tanushi",
                  body: "Free legal help for protesters.",
                  phone: "069 774 4572",
                },
                {
                  tag: "Lawyer",
                  name: "Redi Shima",
                  body: "Free legal help, 24/7, for students and minors detained by the police.",
                  phone: "069 688 1469",
                  link: { label: "@avokat_redi_shima", href: "https://www.instagram.com/avokat_redi_shima/" },
                },
              ],
            },
            {
              id: "mjeke",
              title: "Medical help",
              contacts: [
                {
                  tag: "Medical · 24/7",
                  name: "Albanian Medical Clinic",
                  body: "Free treatment for injured protesters: medication, stitches, IV fluids and possible transport.",
                  phone: "068 24 77 367",
                },
              ],
              note: {
                title: "Volunteers in red scarves",
                body: "Young women in red scarves hand out water and saline and give free first aid at the protest. Their link to the Red Cross has not been verified. Ask for identification, and don't let them replace 127 in serious cases.",
              },
            },
            {
              id: "psikologe",
              title: "Psychological support",
              contacts: [
                {
                  tag: "Psychology · free",
                  name: "Elida Kërçyku",
                  body: "Free psychological support, including in emergencies.",
                  phone: "067 57 47 365",
                },
              ],
            },
            {
              id: "pajisje",
              title: "Saline and masks",
              contacts: [
                {
                  tag: "Free supplies",
                  name: "Rrjeti ASAN",
                  body: "Free saline and medical masks.",
                  phone: "069 36 34 332",
                },
                {
                  tag: "Pharmacy",
                  name: "Dante Pharma",
                  body: "Saline, masks and hyaluronic acid eye drops. The drops are not for rinsing gas out of the eyes.",
                  phone: "068 31 37 804",
                },
              ],
            },
          ],
        },
        alert: "Careful: these numbers are not emergency services. If a life is at risk, call 127.",
      },
      {
        id: "dokumentimi",
        kicker: "After the protest",
        title: "Document. Protect privacy.",
        lead: "Keep the facts without exposing other protesters.",
        summary: "How to document abuses and protect your digital safety.",
        subsections: [
          {
            id: "prova",
            title: "If you saw or went through violence",
            steps: [
              "Write down the time and place, what happened, the witnesses and any identifying marks.",
              "Keep original photos, videos and medical records unedited, with a **backup** somewhere safe.",
              "!**Don't publish other people's faces, names or locations** without their consent, especially minors'.",
              "Talk to a lawyer about filing a complaint.",
              "!Don't rely only on social media posts.",
              `The diaspora prepares reports on human rights abuses during the protests and sends them to European institutions. In [the diaspora's WhatsApp group](${WHATSAPP_INVITE_URL}) you can find people who work on them. Send your material **only privately**, never to the group; if other people appear in it, ask for their consent first.`,
            ],
          },
        ],
      },
    ],
    footer: "For the safety of protesters.",
  },
};
