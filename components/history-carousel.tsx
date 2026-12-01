import { MapPinned } from "lucide-react";
import type { SiteContent } from "@/lib/content";
import { CardSources } from "@/components/card-slider";
import { Slider } from "@/components/slider";

type PastMarches = SiteContent["pastMarches"];

export function HistoryCarousel({
  items,
  carousel,
  sourceLabel,
}: {
  items: PastMarches["items"];
  carousel: PastMarches["carousel"];
  sourceLabel: string;
}) {
  // the content lists the newest first; the page tells its story oldest first
  const story = [...items].reverse();
  return (
    <div className="card-slider">
      <Slider labels={carousel} itemLabels={story.map((item) => item.dateLabel)}>
        {story.map((item) => (
          <article className="slider-card" key={item.dateLabel}>
            <span className="slider-card-eyebrow">{item.dateLabel}</span>
            <h4>{item.title}</h4>
            <p className="history-route">
              <MapPinned aria-hidden="true" size={16} />
              {item.route}
            </p>
            <p>{item.summary}</p>
            <CardSources
              sources={item.source && [{ href: item.source.href, label: `${sourceLabel}: ${item.source.name}` }]}
            />
          </article>
        ))}
      </Slider>
    </div>
  );
}
