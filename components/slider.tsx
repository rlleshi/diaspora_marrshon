"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type SliderLabels = {
  regionLabel: string;
  prevLabel: string;
  nextLabel: string;
  goToLabel: string;
};

// The track scrolls one card per press. Card width is driven by CSS, so the
// step is measured from the rendered cards instead of being hardcoded here.
export function Slider({
  labels,
  itemLabels,
  children,
}: {
  labels: SliderLabels;
  /** one unique name per card, in order, for its dot */
  itemLabels: string[];
  children: ReactNode;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const step = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const cards = Array.from(track.children) as HTMLElement[];
    if (cards.length === 0) return 0;
    if (cards.length > 1) return cards[1].offsetLeft - cards[0].offsetLeft;
    return cards[0].offsetWidth;
  }, []);

  const sync = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    setAtStart(track.scrollLeft <= 1);
    setAtEnd(maxScroll <= 1 || track.scrollLeft >= maxScroll - 1);
    const width = step();
    setActive(width > 0 ? Math.round(track.scrollLeft / width) : 0);
  }, [step]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    sync();
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      track.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [sync]);

  const scrollByCards = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * step(), behavior: "smooth" });
  };

  const scrollToCard = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: index * step(), behavior: "smooth" });
  };

  return (
    <div className="history-carousel">
      <div
        className="history-track"
        ref={trackRef}
        role="group"
        aria-label={labels.regionLabel}
        tabIndex={0}
      >
        {children}
      </div>

      <div className="history-controls">
        <button
          type="button"
          className="history-arrow"
          aria-label={labels.prevLabel}
          onClick={() => scrollByCards(-1)}
          disabled={atStart}
        >
          <ChevronLeft aria-hidden="true" size={20} />
        </button>
        <div className="history-dots">
          {itemLabels.map((itemLabel, index) => (
            <button
              type="button"
              key={itemLabel}
              className={
                index === active ? "history-dot history-dot-active" : "history-dot"
              }
              aria-label={`${labels.goToLabel}: ${itemLabel}`}
              aria-current={index === active}
              onClick={() => scrollToCard(index)}
            />
          ))}
        </div>
        {/* phones: a count in place of the dots, which are too many for the row */}
        <span className="history-count" aria-hidden="true">
          {Math.min(active + 1, itemLabels.length)} / {itemLabels.length}
        </span>
        <button
          type="button"
          className="history-arrow"
          aria-label={labels.nextLabel}
          onClick={() => scrollByCards(1)}
          disabled={atEnd}
        >
          <ChevronRight aria-hidden="true" size={20} />
        </button>
      </div>
    </div>
  );
}
