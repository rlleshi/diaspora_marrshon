import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Slider, type SliderLabels } from "@/components/slider";

export type CardSource = { href: string; label: string };

export type SliderCard = {
  /** unique within its slider */
  key: string;
  image?: { src: string; alt: string; width: number; height: number; contain?: boolean };
  eyebrow?: ReactNode;
  title: string;
  body?: string;
  /** a page of this site: the whole card is the link */
  href?: string;
  /** where the card's facts come from, linked at its bottom: other sites, or pages of this one; not with href */
  sources?: CardSource[];
};

/** The links at the bottom of a card. */
export function CardSources({ sources }: { sources?: CardSource[] }) {
  if (!sources?.length) return null;
  return (
    <span className="slider-card-sources">
      {sources.map(({ href, label }) =>
        href.startsWith("/") ? (
          <Link className="slider-card-source" href={href} key={href}>
            {label}
          </Link>
        ) : (
          <a className="slider-card-source" href={href} key={href} target="_blank" rel="noreferrer">
            {label}
          </a>
        ),
      )}
    </span>
  );
}

/** The bordered picture cards of flamingorevolution.eu, in a slider. */
export function CardSlider({ labels, cards }: { labels: SliderLabels; cards: SliderCard[] }) {
  return (
    <div className="card-slider">
      <Slider labels={labels} itemLabels={cards.map((card) => card.key)}>
        {cards.map((card) => {
          const inner = (
            <>
              {card.image ? (
                <Image
                  className={card.image.contain ? "is-contained" : undefined}
                  src={card.image.src}
                  alt={card.image.alt}
                  width={card.image.width}
                  height={card.image.height}
                  sizes="(max-width: 760px) 82vw, (max-width: 1100px) 46vw, 380px"
                />
              ) : null}
              {card.eyebrow ? <span className="slider-card-eyebrow">{card.eyebrow}</span> : null}
              <h3>{card.title}</h3>
              {card.body ? <p>{card.body}</p> : null}
              <CardSources sources={card.sources} />
            </>
          );
          return card.href ? (
            <Link className="slider-card" key={card.key} href={card.href}>
              {inner}
            </Link>
          ) : (
            <article className="slider-card" key={card.key}>
              {inner}
            </article>
          );
        })}
      </Slider>
    </div>
  );
}
