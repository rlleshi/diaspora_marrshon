import { LiveTrackerPage } from "@/components/live-tracker-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "en",
  path: "/pulsi",
  ownImage: true,
  feed: "/en/pulsi/feed.xml",
  title: "Albania protest tracker: daily turnout in Tirana since 31 May 2026 | Flamingo Revolution Diaspora",
  description:
    "How big the anti-government protests in Tirana, Albania, are each day since 31 May 2026: 193 days of protest demanding Rama's resignation, with a crowd index from livestream footage, a note on what happened each day and the key moments.",
});

export default function Page() {
  return <LiveTrackerPage locale="en" />;
}
