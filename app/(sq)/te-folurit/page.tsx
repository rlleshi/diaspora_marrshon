import { SpeechPage } from "@/components/speech-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "sq",
  path: "/te-folurit",
  title: "Njohja e të folurit shqip: një model i hapur | Flamingo Revolution Diaspora",
  description:
    "Po ndërtojmë një model të hapur që e kthen të folurin shqip në tekst, falas për këdo. Vullnetarët shkruajnë copëza të shkurtra me të folur të vërtetë shqip.",
});

export default function Page() {
  return <SpeechPage locale="sq" />;
}
