import { SpeechPage } from "@/components/speech-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "sq",
  path: "/te-folurit",
  title: "Njohja e të folurit shqip (ASR): një model open-source | Flamingo Revolution Diaspora",
  description:
    "Po ndërtojmë një model open-source për njohjen automatike të të folurit (ASR) që e kthen të folurin shqip në tekst, falas për këdo. Vullnetarët shkruajnë copëza të shkurtra me të folur të vërtetë shqip.",
});

export default function Page() {
  return <SpeechPage locale="sq" />;
}
