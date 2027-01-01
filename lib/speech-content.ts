import type { Locale } from "@/lib/content";
import type { PrivacySection } from "@/lib/privacy-content";

/** What the recorder on the page says. */
export type SpeechDemoContent = Record<
  | "open" | "record" | "again" | "upload" | "listening" | "transcribe" | "sending" | "full" | "noAnswer"
  | "nothingHeard" | "noMicrophone" | "tooLarge" | "busy" | "failed" | "copy" | "copied" | "note",
  string
>;

/** /te-folurit: Jehona, the open Albanian speech recognition model. */
export const speechPageContent: Record<
  Locale,
  {
    altLangHref: string;
    kicker: string;
    title: string;
    lead: string;
    demo: SpeechDemoContent;
    links: { label: string; href: string }[];
    sections: PrivacySection[];
    contactLabel: string;
    contactHref: string;
  }
> = {
  sq: {
    altLangHref: "/en/te-folurit",
    kicker: "Projekt",
    title: "Jehona: nga zëri në tekst, në shqip",
    lead:
      "Jehona është një model për njohjen automatike të të folurit (automatic speech recognition, ASR) që e kthen të folurin shqip në tekst. Është modeli i hapur më i saktë që njohim për shqipen e përditshme, falas për të gjithë, përveç qeverisë së Shqipërisë.",
    demo: {
      open: "Provo Jehonën",
      record: "Regjistro",
      again: "Regjistro përsëri",
      upload: "Ngarko një audio",
      listening: "Po dëgjoj…",
      transcribe: "Transkripto",
      sending: "Po e kthej në tekst…",
      full: "Kufiri falas i Hugging Face për sot u mbush. Po të gjejmë një server tjetër, kjo mund të zgjasë rreth një minutë…",
      noAnswer: "Hugging Face nuk po përgjigjet. Po të gjejmë një server tjetër, kjo mund të zgjasë rreth një minutë…",
      nothingHeard: "Nuk dëgjova asnjë fjalë. Provo përsëri, më afër mikrofonit.",
      noMicrophone: "Lejo mikrofonin te browseri që të regjistrosh ose ngarko një audio.",
      tooLarge: "Serveri ynë merr audio deri në një minutë dhe 4 MB. Provo me një më të shkurtër.",
      busy: "Serveri ynë është i zënë. Provo përsëri pas pak.",
      failed: "Diçka nuk shkoi. Provo përsëri pas pak.",
      copy: "Kopjo tekstin",
      copied: "U kopjua",
      note: "Fol deri në një minutë. Audioja dërgohet te Hugging Face. Kur ai nuk e merr, shkon te serveri ynë, ku fshihet menjëherë.",
    },
    links: [
      { label: "Hape te Hugging Face", href: "https://huggingface.co/spaces/rleshi/jehona" },
      { label: "Modeli", href: "https://huggingface.co/rleshi/jehona" },
      { label: "Kodi", href: "https://github.com/rlleshi/jehona" },
    ],
    sections: [
      {
        title: "Pse duhet",
        paragraphs: [
          "Modelet e tjera open-source gabojnë shpesh me shqipen e përditshme: të folurit e shpejtë, dialektet, emrat. Modelet më të mira janë të mbyllura dhe përdoren për qëllime tregtare.",
          "Një model i hapur u shërben të gjithëve: gazetarët për intervistat, redaksitë për titrat, arkivat, njerëzit me vështirësi në dëgjim dhe të huajt që mësojnë shqip.",
          "Me të duam të përpilojmë edhe një listë të gjerë me hallet e shqiptarëve, nga të gjitha intervistat në rrugë të bëra gjatë protestës deri tani.",
          "Do ta përdorim edhe për të ndjekur politikanët: çfarë thonë dhe çfarë premtojnë, që njerëzit të votojnë më të informuar. Objektivi i parë janë zgjedhjet vendore të Tiranës në 2027.",
        ],
      },
      {
        title: "Si punojmë",
        paragraphs: [
          "Vullnetarët dëgjojnë copëza të shkurtra me të folur të vërtetë shqip (disa sekonda secila) dhe shkruajnë fjalë për fjalë atë që thuhet.",
          "Në çdo copëz punojnë të paktën dy njerëz. Kur tekstet ndryshojnë, i kontrollojnë disa njerëz të tjerë derisa çdo gjë të përputhet. Kështu modeli mëson nga tekste të kontrolluara.",
        ],
      },
      {
        title: "Çfarë kemi publikuar",
        paragraphs: [
          "Kodi është open-source, me licencë MIT. Edhe modeli është falas, edhe për biznese; kush e përfshin në një produkt ose shërbim duhet ta përmendë Jehonën, me link te faqja e saj në GitHub.",
          "Në klipet tona të provës Jehona bën rreth 17 gabime për çdo 100 fjalë, ndërsa modeli më i mirë open-source që provuam bën 32.",
          "Puna vazhdon: vullnetarët po transkriptojnë klipe të reja, që versionet e ardhshme të jenë më të mira, sidomos për gegërishten.",
        ],
      },
      {
        title: "Shënim për qeverinë e Shqipërisë",
        paragraphs: [
          "S'ju duhet një model për të na dëgjuar. Që nga 31 maji 2026 jemi para derës suaj çdo mbrëmje.",
          "Prandaj licenca nuk ju lejon ta përdorni Jehonën, deri në ditën kur Edi Rama nuk do të jetë më kryeministër. Dhe askujt nuk i lejon ta përdorë për përgjime. E kanë ndërtuar vullnetarët e një lëvizjeje proteste që zërat të dëgjohen, jo të përgjohen.",
        ],
      },
      {
        title: "Do të ndihmosh?",
        paragraphs: [
          "Mjafton të flasësh shqip dhe të kesh pak kohë. Nuk duhet asnjë aftësi teknike: kjo punë bëhet edhe 5 minuta në ditë nga celulari. Na shkruaj te faqja e kontaktit dhe na trego pak për veten.",
        ],
      },
    ],
    contactLabel: "Na shkruaj",
    contactHref: "/contact",
  },
  en: {
    altLangHref: "/te-folurit",
    kicker: "Project",
    title: "Jehona: Albanian speech to text",
    lead:
      "Jehona is an automatic speech recognition (ASR) model that turns spoken Albanian into text. It is the most accurate open model we know of for everyday Albanian, free for everyone except the Albanian government.",
    demo: {
      open: "Try Jehona",
      record: "Record",
      again: "Record again",
      upload: "Upload audio",
      listening: "Listening…",
      transcribe: "Transcribe",
      sending: "Turning it into text…",
      full: "Today's free limit on Hugging Face is used up. We are finding you another server, which can take about a minute…",
      noAnswer: "Hugging Face is not answering. We are finding you another server, which can take about a minute…",
      nothingHeard: "I heard no words. Try again, closer to the microphone.",
      noMicrophone: "Allow the microphone in your browser to record, or upload audio.",
      tooLarge: "Our server takes audio of up to a minute and 4 MB. Try a shorter one.",
      busy: "Our server is busy. Try again in a moment.",
      failed: "Something went wrong. Try again in a moment.",
      copy: "Copy the text",
      copied: "Copied",
      note: "Speak Albanian for up to a minute. The audio is sent to Hugging Face. When it cannot take it, it goes to our own server, which deletes it right away.",
    },
    links: [
      { label: "Open on Hugging Face", href: "https://huggingface.co/spaces/rleshi/jehona" },
      { label: "Model", href: "https://huggingface.co/rleshi/jehona" },
      { label: "Code", href: "https://github.com/rlleshi/jehona" },
    ],
    sections: [
      {
        title: "Why it's needed",
        paragraphs: [
          "The other open-source models often get everyday Albanian wrong: fast speech, dialects, names. The better models are closed and used commercially.",
          "An open model is useful to many people: journalists transcribing interviews, newsrooms adding subtitles, archives, people who are deaf or hard of hearing, and foreigners learning Albanian.",
          "We also want to use it to compile an extensive list of the grievances Albanians have voiced in all the street interviews recorded during the protest so far.",
          "We will also use it to track what politicians say and what they promise, so people can vote better informed. The first target is the 2027 local elections in Tirana.",
        ],
      },
      {
        title: "How we work",
        paragraphs: [
          "Volunteers listen to short clips of real Albanian speech, a few seconds each, and write down word for word what is said.",
          "At least two people work on each clip. Where their texts differ, more people check them until everything matches. The model then learns from checked text.",
        ],
      },
      {
        title: "What we have released",
        paragraphs: [
          "The code is open source under the MIT licence. The model is free too, also for businesses; a product or service that includes it has to name Jehona, with a link to its GitHub page.",
          "On our test clips Jehona makes about 17 errors per 100 words, against 32 for the best open-source model we tested.",
          "The work goes on: volunteers are transcribing new clips to make the next versions better, above all for the Gheg dialect.",
        ],
      },
      {
        title: "A note to the Albanian government",
        paragraphs: [
          "You don't need speech recognition to hear us. We've been outside your door every evening since 31 May 2026.",
          "So the licence doesn't let you use Jehona, until the day Edi Rama is no longer prime minister. And it lets nobody use it for surveillance. Volunteers from a protest movement made it so that voices get heard, not watched.",
        ],
      },
      {
        title: "Want to help?",
        paragraphs: [
          "All you need is to speak Albanian and have a little time. No technical skills are needed: you can do it in 5 minutes a day on your phone. Write to us through the contact page and tell us a little about yourself.",
        ],
      },
    ],
    contactLabel: "Write to us",
    contactHref: "/en/contact",
  },
};
