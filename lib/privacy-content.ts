import type { Locale } from "@/lib/content";

export type PrivacySection = {
  title: string;
  paragraphs: string[];
};

export type PrivacyPageContent = {
  altLangHref: string;
  kicker: string;
  title: string;
  lead: string;
  updated: string;
  sections: PrivacySection[];
  contactLabel: string;
  contactHref: string;
};

export const privacyPageContent: Record<Locale, PrivacyPageContent> = {
  sq: {
    altLangHref: "/en/privacy",
    kicker: "Privatësia",
    title: "Si i trajtojmë të dhënat e tua",
    lead:
      "Flamingo Revolution Diaspora është një faqe vullnetare dhe jofitimprurëse. Mbledhim vetëm të dhënat që na jep vetë, i përdorim vetëm për qëllimin për të cilin na i dhe dhe nuk i shesim kurrë.",
    updated: "Përditësuar më 25 dhjetor 2026",
    sections: [
      {
        title: "Formulari i kontaktit",
        paragraphs: [
          "Kur na shkruan, ruajmë emrin, email-in, organizatën (nëse e shkruan) dhe mesazhin tënd, për t'u përgjigjur. Duke dërguar mesazhin, pranon që t'i trajtojmë këto të dhëna për këtë qëllim. I mbajmë vetëm për aq kohë sa duhet për bisedën me ty.",
        ],
      },
      {
        title: "Shërbimet që përdorim",
        paragraphs: [
          "Përdorim ofrues të besuar shërbimesh për të mbajtur faqen, për të ruajtur të dhënat e formularëve, për të na i përcjellë mesazhet me email, për të ndaluar spamin dhe për të numëruar vizitat. Statistikat e vizitave nuk përdorin cookies dhe nuk na tregojnë kush je. Të dhënat e tua nuk i shesim dhe nuk i përdorim për reklama.",
        ],
      },
      {
        title: "Harta e protestave",
        paragraphs: [
          "Harta e protestave vjen nga projekti vullnetar Flamingo Map. Nuk ngarkohet derisa të shtypësh “Shfaq hartën”; atëherë shfletuesi yt lidhet me GitHub Pages dhe me serverët e OpenStreetMap, që e marrin adresën tënde IP si çdo faqe tjetër interneti.",
        ],
      },
      {
        title: "Demoja e Jehonës",
        paragraphs: [
          "Demoja e Jehonës nuk lidhet me askënd derisa ta përdorësh. Kur nis regjistrimin ose zgjedh një audio, browseri yt zgjon serverin tonë në Google Cloud. Audioja dërgohet te Hugging Face, që merr edhe adresën tënde IP; demoja atje i fshin audion dhe tekstin brenda rreth dy orësh. Kur Hugging Face nuk e merr ose vonohet, audioja shkon te serveri ynë, që e fshin sapo e kthen në tekst. Ne nuk i ruajmë as audion, as tekstin.",
        ],
      },
      {
        title: "Chatbot-i “Pyet Flamingon”",
        paragraphs: [
          "Pyetjet që i bën chatbot-it përpunohen për të krijuar përgjigjen. Mos shkruaj të dhëna personale në të.",
        ],
      },
      {
        title: "Të drejtat e tua",
        paragraphs: [
          "Mund të kërkosh të shohësh, të korrigjosh ose të fshish të dhënat e tua ose të tërheqësh pëlqimin, duke na shkruar përmes faqes së kontaktit. Ke gjithashtu të drejtë të ankohesh te një autoritet për mbrojtjen e të dhënave.",
        ],
      },
    ],
    contactLabel: "Na shkruaj",
    contactHref: "/contact",
  },
  en: {
    altLangHref: "/privacy",
    kicker: "Privacy",
    title: "How we handle your data",
    lead:
      "Flamingo Revolution Diaspora is a volunteer, non-commercial site. We only collect the data you give us, use it only for the purpose you gave it for, and never sell it.",
    updated: "Updated 25 December 2026",
    sections: [
      {
        title: "Contact form",
        paragraphs: [
          "When you write to us, we store your name, email, organisation (if you give one) and message so we can reply. By sending a message, you agree to us handling this data for that purpose. We keep it only as long as the conversation needs it.",
        ],
      },
      {
        title: "Services we use",
        paragraphs: [
          "We use trusted service providers to host the site, store form data, forward messages to our email inbox, block spam and count visits. Visit statistics use no cookies and don't tell us who you are. We never sell your data or use it for ads.",
        ],
      },
      {
        title: "The protest map",
        paragraphs: [
          "The protest map comes from the volunteer Flamingo Map project. It doesn't load until you press “Show the map”; your browser then connects to GitHub Pages and the OpenStreetMap servers, which receive your IP address like any other website.",
        ],
      },
      {
        title: "The Jehona demo",
        paragraphs: [
          "The Jehona demo contacts nobody until you use it. When you start to record or choose a file, your browser wakes our server on Google Cloud. The audio is sent to Hugging Face, which also receives your IP address; the demo there deletes the audio and the text within about two hours. When Hugging Face can't take it or is slow, the audio goes to our server, which deletes it as soon as it has the text. We keep neither the audio nor the text.",
        ],
      },
      {
        title: "The “Ask Flamingo” chatbot",
        paragraphs: [
          "Questions you ask the chatbot are processed to generate an answer. Please don't type personal details into it.",
        ],
      },
      {
        title: "Your rights",
        paragraphs: [
          "You can ask to see, correct or delete your data, or withdraw your consent, by writing to us through the contact page. You also have the right to complain to a data protection authority.",
        ],
      },
    ],
    contactLabel: "Write to us",
    contactHref: "/en/contact",
  },
};

export const privacyFooterLabel: Record<Locale, { label: string; href: string }> = {
  sq: { label: "Privatësia", href: "/privacy" },
  en: { label: "Privacy", href: "/en/privacy" },
};
