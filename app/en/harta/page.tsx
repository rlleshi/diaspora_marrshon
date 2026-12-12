import { MapPage } from "@/components/map-page";
import { mapSnapshot } from "@/lib/map-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "en",
  path: "/harta",
  title: "Flamingo Map: Albanian protests around the world | Flamingo Revolution Diaspora",
  description:
    `${mapSnapshot.protestsAbroad} protests by Albanians in ${mapSnapshot.citiesAbroad} cities across ${mapSnapshot.countriesAbroad} countries outside Albania, from Vancouver to Melbourne, on the volunteer Flamingo Map: where and when each was held, and how many took part where known.`,
});

export default function EnglishPage() {
  return <MapPage locale="en" />;
}
