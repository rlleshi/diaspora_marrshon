"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

const COLUMNS = 4;

/**
 * The sister site's team wall, with professions in place of names: columns that
 * scroll without end. Each list is drawn twice and moves by exactly one copy;
 * screen readers get the plain list instead.
 */
export function ProfessionWall({
  label,
  items,
  pauseLabel,
  playLabel,
}: {
  label: string;
  items: string[];
  pauseLabel: string;
  playLabel: string;
}) {
  const [paused, setPaused] = useState(false);
  const columns = Array.from({ length: COLUMNS }, (_, column) =>
    items.filter((_, index) => index % COLUMNS === column),
  );

  return (
    <>
      <ul className="sr-only" aria-label={label}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className={paused ? "wall is-paused" : "wall"} aria-hidden="true">
        {columns.map((column, index) => (
          <div className="wall-column" key={index}>
            <div className="wall-track" style={{ animationDuration: `${32 + index * 5}s` }}>
              {[0, 1].map((copy) => (
                <div className="wall-group" key={copy}>
                  {column.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button type="button" className="wall-toggle" onClick={() => setPaused(!paused)}>
        {paused ? <Play aria-hidden="true" size={15} /> : <Pause aria-hidden="true" size={15} />}
        {paused ? playLabel : pauseLabel}
      </button>
    </>
  );
}
