import type { Locale } from "@/lib/content";
import type { PrivacySection } from "@/lib/privacy-content";

/** /te-folurit: the open Albanian speech recognition project. */
export const speechPageContent: Record<
  Locale,
  {
    altLangHref: string;
    kicker: string;
    title: string;
    lead: string;
    sections: PrivacySection[];
    contactLabel: string;
    contactHref: string;
  }
> = {
  sq: {
    altLangHref: "/en/te-folurit",
    kicker: "Projekt",
    title: "Njohja e të folurit shqip",
    lead:
      "Po ndërtojmë një model që e kthen të folurin shqip në tekst. Synojmë që të jetë modeli më i mirë i hapur për shqipen, falas për këdo.",
    sections: [
      {
        title: "Pse duhet",
        paragraphs: [
          "Modelet e hapura që ekzistojnë sot gabojnë shpesh me shqipen e përditshme: të folurit e shpejtë, dialektet, emrat. Modelet më të mira janë të mbyllura dhe përdoren për qëllime tregtare.",
          "Një model i hapur mund ta përdorë kushdo: gazetarët për intervistat, redaksitë për titrat, arkivat dhe njerëzit me vështirësi në dëgjim.",
        ],
      },
      {
        title: "Si punojmë",
        paragraphs: [
          "Vullnetarët dëgjojnë copëza të shkurtra me të folur të vërtetë shqip (disa sekonda secila) dhe shkruajnë fjalë për fjalë atë që thuhet.",
          "Çdo copëz e shkruajnë dy njerëz veç e veç. Kur tekstet ndryshojnë, i kontrollon një i tretë. Kështu modeli mëson nga tekste të kontrolluara.",
        ],
      },
      {
        title: "Çfarë do të publikojmë",
        paragraphs: ["Modelin do ta publikojmë të hapur, që ta përdorë kushdo falas."],
      },
      {
        title: "Do të ndihmosh?",
        paragraphs: [
          "Mjafton të flasësh mirë shqip dhe të kesh pak kohë. Na shkruaj te faqja e kontaktit dhe na trego pak për veten.",
        ],
      },
    ],
    contactLabel: "Na shkruaj",
    contactHref: "/contact",
  },
  en: {
    altLangHref: "/te-folurit",
    kicker: "Project",
    title: "Albanian speech recognition",
    lead:
      "We are building a model that turns spoken Albanian into text. We aim to make it the best open model for Albanian, free for anyone to use.",
    sections: [
      {
        title: "Why it's needed",
        paragraphs: [
          "The open models available today often get everyday Albanian wrong: fast speech, dialects, names. The better models are closed and used commercially.",
          "An open model is there for anyone: journalists transcribing interviews, newsrooms adding subtitles, archives, and people who are deaf or hard of hearing.",
        ],
      },
      {
        title: "How we work",
        paragraphs: [
          "Volunteers listen to short clips of real Albanian speech, a few seconds each, and write down word for word what is said.",
          "Two people transcribe each clip separately. Where their texts differ, a third person checks. The model then learns from checked text.",
        ],
      },
      {
        title: "What we will release",
        paragraphs: ["We will release the model openly, for anyone to use free of charge."],
      },
      {
        title: "Want to help?",
        paragraphs: [
          "All you need is good Albanian and a little time. Write to us through the contact page and tell us a little about yourself.",
        ],
      },
    ],
    contactLabel: "Write to us",
    contactHref: "/en/contact",
  },
};
