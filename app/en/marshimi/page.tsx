import { MarchPage } from "@/components/march-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "en",
  path: "/marshimi",
  title: "The 2026 Albanian protests: violence against protesters and the diaspora | Flamingo Revolution Diaspora",
  description:
    "The Flamingo Revolution protests since 31 May 2026: violence against protesters, arrests and injuries with their sources, the causes, the timeline and what the diaspora has done.",
});

export default function EnglishPage() {
  return <MarchPage locale="en" />;
}
