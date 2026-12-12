import { ScandalsPage } from "@/components/scandals-page";
import { scandals } from "@/data/scandals";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "en",
  path: "/liste_vuajtjesh",
  title: `Rama government scandals 2013–2026: ${scandals.length} cases with sources | Flamingo Revolution Diaspora`,
  description:
    `${scandals.length} Rama-government scandals (2013–2026), researched and checked against Albanian investigative journalism, translated from the original Albanian research.`,
});

export default function Page() {
  return <ScandalsPage locale="en" />;
}
