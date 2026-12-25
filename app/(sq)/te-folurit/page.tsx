import { SpeechPage } from "@/components/speech-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "sq",
  path: "/te-folurit",
  title: "Jehona, njohja e të folurit shqip: nga zëri në tekst me një model open-source (ASR) | Flamingo Revolution Diaspora",
  description:
    "Provo Jehonën, modelin open-source që e kthen të folurin shqip në tekst, falas për këdo. Mund të ndihmosh edhe ti: vullnetarët shkruajnë copëza të shkurtra me të folur shqip, 5 minuta në ditë nga telefoni.",
});

export default function Page() {
  return <SpeechPage locale="sq" />;
}
