import { HomePage } from "@/components/home-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "en",
  path: "/",
  title: "Flamingo Revolution Diaspora: Albanians abroad in the 2026 Albania protests",
  description:
    "The anti-government protests in Tirana since 31 May 2026 and the Albanians abroad who joined them: daily turnout, a map of protests worldwide, protest safety, the Rama government scandals and Albanian speech recognition.",
});

export default function EnglishPage() {
  return <HomePage locale="en" />;
}
