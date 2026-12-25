import { SpeechPage } from "@/components/speech-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "en",
  path: "/te-folurit",
  title: "Jehona, Albanian speech to text: an open-source speech recognition model (ASR) | Flamingo Revolution Diaspora",
  description:
    "Try Jehona, the open-source model that turns spoken Albanian into text, free for anyone to use. You can help: volunteers transcribe short clips of real Albanian speech, 5 minutes a day on a phone.",
});

export default function Page() {
  return <SpeechPage locale="en" />;
}
