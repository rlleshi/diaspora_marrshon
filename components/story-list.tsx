"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { CardSources, type CardSource } from "@/components/card-slider";

export type StoryRow = {
  /** unique within its list */
  key: string;
  /** the left column: a date, a number or a name */
  label?: string;
  iso?: string;
  /** the label links here */
  href?: string;
  /** the label is a number: set large */
  figure?: boolean;
  /** a row with a title is a headline that opens its text */
  title?: string;
  place?: string;
  body?: string;
  sources?: CardSource[];
  /** shown only once the reader asks for the whole list */
  extra?: boolean;
};

function Label({ row: { label, iso, href, figure } }: { row: StoryRow }) {
  const text = iso ? <time dateTime={iso}>{label}</time> : label;
  return (
    <span className={figure ? "story-label story-label--figure" : "story-label"}>
      {href ? <Link href={href}>{text}</Link> : text}
    </span>
  );
}

/** The one block of the protests page: rows in order, the less important ones folded in place. */
export function StoryList({ rows, more, less }: { rows: StoryRow[]; more: string; less: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const folded = rows.some(({ extra }) => extra);

  return (
    <>
      <ol className="story-list" id={id}>
        {rows.map((row) => (
          <li key={row.key} hidden={row.extra && !open}>
            {row.title ? (
              <details>
                <summary>
                  <Label row={row} />
                  <h4>{row.title}</h4>
                  <ChevronDown aria-hidden="true" size={20} />
                </summary>
                <div className="story-detail">
                  {row.place ? <p className="story-place">{row.place}</p> : null}
                  <p>{row.body}</p>
                  <CardSources sources={row.sources} />
                </div>
              </details>
            ) : (
              <div className="story-line">
                <Label row={row} />
                <p>{row.body}</p>
              </div>
            )}
          </li>
        ))}
      </ol>
      {folded ? (
        <button className="story-more" type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          {open ? less : `${more} (${rows.length})`}
        </button>
      ) : null}
    </>
  );
}
