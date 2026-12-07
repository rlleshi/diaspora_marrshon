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
      "Po ndërtojmë një model për njohjen automatike të të folurit (automatic speech recognition, ASR) që e kthen të folurin shqip në tekst. Synojmë që të jetë modeli më i mirë open-source për shqipen, falas për këdo.",
    sections: [
      {
        title: "Pse duhet",
        paragraphs: [
          "Modelet open-source që ekzistojnë sot gabojnë shpesh me shqipen e përditshme: të folurit e shpejtë, dialektet, emrat. Modelet më të mira janë të mbyllura dhe përdoren për qëllime tregtare.",
          "Një model open-source mund ta përdorë kushdo: gazetarët për intervistat, redaksitë për titrat, arkivat, njerëzit me vështirësi në dëgjim dhe të huajt që mësojnë shqip.",
          "Me të duam të përpilojmë edhe një listë të gjerë me hallet e shqiptarëve, nga të gjitha intervistat në rrugë të bëra gjatë protestës deri tani.",
          "Do ta përdorim edhe për të ndjekur politikanët: çfarë thonë dhe çfarë premtojnë, që njerëzit të votojnë më të informuar. Objektivi i parë janë zgjedhjet vendore të Tiranës në 2027.",
        ],
      },
      {
        title: "Si punojmë",
        paragraphs: [
          "Vullnetarët dëgjojnë copëza të shkurtra me të folur të vërtetë shqip (disa sekonda secila) dhe shkruajnë fjalë për fjalë atë që thuhet.",
          "Çdo copëz e shkruajnë dy njerëz veç e veç. Kur tekstet ndryshojnë, i kontrollojnë disa njerëz të tjerë derisa çdo gjë të përputhet. Kështu modeli mëson nga tekste të kontrolluara.",
        ],
      },
      {
        title: "Çfarë do të publikojmë",
        paragraphs: ["Modelin do ta publikojmë si open-source, që ta përdorë kushdo falas."],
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
    title: "Albanian speech recognition",
    lead:
      "We are building an automatic speech recognition (ASR) model that turns spoken Albanian into text. We aim to make it the best open-source model for Albanian, free for anyone to use.",
    sections: [
      {
        title: "Why it's needed",
        paragraphs: [
          "The open-source models available today often get everyday Albanian wrong: fast speech, dialects, names. The better models are closed and used commercially.",
          "An open-source model is there for anyone: journalists transcribing interviews, newsrooms adding subtitles, archives, people who are deaf or hard of hearing, and foreigners learning Albanian.",
          "We also want to use it to compile an extensive list of the grievances Albanians have voiced in all the street interviews recorded during the protest so far.",
          "We will also use it to track what politicians say and what they promise, so people can vote better informed. The first target is the 2027 local elections in Tirana.",
        ],
      },
      {
        title: "How we work",
        paragraphs: [
          "Volunteers listen to short clips of real Albanian speech, a few seconds each, and write down word for word what is said.",
          "Two people transcribe each clip separately. Where their texts differ, more people check them until everything matches. The model then learns from checked text.",
        ],
      },
      {
        title: "What we will release",
        paragraphs: ["We will release the model as open source, for anyone to use free of charge."],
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
