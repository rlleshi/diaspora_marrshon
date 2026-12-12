import { MapPage } from "@/components/map-page";
import { mapSnapshot } from "@/lib/map-content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "sq",
  path: "/harta",
  title: "Flamingo Map: harta e protestave të shqiptarëve në botë | Flamingo Revolution Diaspora",
  description:
    `${mapSnapshot.protestsAbroad} protesta të shqiptarëve në ${mapSnapshot.citiesAbroad} qytete të ${mapSnapshot.countriesAbroad} shteteve jashtë Shqipërisë, nga Vankuveri te Melburni, në hartën vullnetare Flamingo Map: ku dhe kur u mbajt secila dhe sa vetë morën pjesë, kur dihet.`,
});

export default function Page() {
  return <MapPage locale="sq" />;
}
