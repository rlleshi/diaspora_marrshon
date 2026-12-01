import { AboutPage } from "@/components/about-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "sq",
  path: "/rreth-nesh",
  title: "Rreth nesh | Flamingo Revolution Diaspora",
  description:
    "Kush jemi: diaspora shqiptare në Revolucionin Flamingo, çfarë kërkojmë dhe parimi mbi të cilin qëndrojmë.",
});

export default function Page() {
  return <AboutPage locale="sq" />;
}
