import { LiveTrackerPage } from "@/components/live-tracker-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "sq",
  path: "/pulsi",
  ownImage: true,
  feed: "/pulsi/feed.xml",
  title: "Protesta në Tiranë ditë pas dite: pjesëmarrja që nga 31 maji 2026 | Flamingo Revolution Diaspora",
  description:
    "Sa e madhe është protesta kundër qeverisë Rama në Tiranë çdo ditë që nga 31 maji 2026: 193 ditë në shesh, me indeksin e pjesëmarrjes nga transmetimet live, një shënim për çdo ditë dhe momentet kyçe.",
});

export default function Page() {
  return <LiveTrackerPage locale="sq" />;
}
