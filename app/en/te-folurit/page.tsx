import { SpeechPage } from "@/components/speech-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "en",
  path: "/te-folurit",
  title: "Albanian speech recognition: an open model | Flamingo Revolution Diaspora",
  description:
    "We are building an open model that turns spoken Albanian into text, free for anyone to use. Volunteers transcribe short clips of real Albanian speech.",
});

export default function Page() {
  return <SpeechPage locale="en" />;
}
