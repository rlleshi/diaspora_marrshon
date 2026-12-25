import type { Locale } from "@/lib/content";
import type { PrivacySection } from "@/lib/privacy-content";

/** The demo page of Jehona on Hugging Face, without its frame. */
export const SPEECH_DEMO_SRC = "https://rleshi-jehona.hf.space/?__theme=light";

/** /te-folurit: Jehona, the open Albanian speech recognition model. */
export const speechPageContent: Record<
  Locale,
  {
    altLangHref: string;
    kicker: string;
    title: string;
    lead: string;
    demo: { title: string; loadLabel: string; loadNote: string };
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
      "Jehona është një model për njohjen automatike të të folurit (automatic speech recognition, ASR) që e kthen të folurin shqip në tekst. Është modeli open-source më i saktë që njohim për shqipen e përditshme, falas për këdo.",
    demo: {
      title: "Demoja e Jehonës",
      loadLabel: "Provo Jehonën",
      loadNote:
        "Regjistro zërin ose ngarko një audio deri në 15 minuta. Demoja punon te Hugging Face dhe audioja jote dërgohet atje. Pa llogari te Hugging Face mund ta provosh vetëm disa herë në ditë.",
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
          "Një model open-source mund ta përdorë kushdo: gazetarët për intervistat, redaksitë për titrat, arkivat, njerëzit me vështirësi në dëgjim dhe të huajt që mësojnë shqip.",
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
          "Modeli dhe kodi janë open-source, me licencë MIT, që t'i përdorë kushdo falas.",
          "Në klipet tona të provës Jehona bën rreth 18 gabime për çdo 100 fjalë, ndërsa modeli tjetër më i mirë open-source që provuam bën 32.",
          "Puna vazhdon: vullnetarët po transkriptojnë klipe të reja, që versionet e ardhshme të jenë më të mira, sidomos për gegërishten.",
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
      "Jehona is an automatic speech recognition (ASR) model that turns spoken Albanian into text. It is the most accurate open-source model we know of for everyday Albanian, free for anyone to use.",
    demo: {
      title: "The Jehona demo",
      loadLabel: "Try Jehona",
      loadNote:
        "Record your voice or upload audio of up to 15 minutes. The demo runs on Hugging Face, and your audio is sent there. Without a Hugging Face account you can only try it a few times a day.",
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
          "An open-source model is there for anyone: journalists transcribing interviews, newsrooms adding subtitles, archives, people who are deaf or hard of hearing, and foreigners learning Albanian.",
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
          "The model and the code are open source under the MIT licence, for anyone to use free of charge.",
          "On our test clips Jehona makes about 18 errors per 100 words, against 32 for the next best open-source model we tested.",
          "The work goes on: volunteers are transcribing new clips to make the next versions better, above all for the Gheg dialect.",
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
