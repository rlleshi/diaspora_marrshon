import { AboutPage } from "@/components/about-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "en",
  path: "/rreth-nesh",
  title: "About us | Flamingo Revolution Diaspora",
  description:
    "Who we are: the Albanian diaspora in the Flamingo Revolution, what we ask for and the principle we stand on.",
});

export default function EnglishPage() {
  return <AboutPage locale="en" />;
}
