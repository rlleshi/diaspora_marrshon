import { SpeechPage } from "@/components/speech-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "en",
  path: "/te-folurit",
  title: "Albanian automatic speech recognition (ASR): an open-source model | Flamingo Revolution Diaspora",
  description:
    "We are building an open-source automatic speech recognition (ASR) model that turns spoken Albanian into text, free for anyone to use. Volunteers transcribe short clips of real Albanian speech.",
});

export default function Page() {
  return <SpeechPage locale="en" />;
}
