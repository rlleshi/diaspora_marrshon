"use client";

import { useEffect, useRef, useState } from "react";

/** The guide's topics, always at hand: beside the text on wide screens, a strip above it on phones. */
export function SafetyNav({
  label,
  topics,
}: {
  label: string;
  topics: Array<{ id: string; label: string }>;
}) {
  const [active, setActive] = useState("");
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    // the topic crossing a line in the upper part of the screen is the one being read
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -64% 0px" },
    );
    list.current?.querySelectorAll("a").forEach((link) => {
      const topic = document.getElementById(link.hash.slice(1));
      if (topic) observer.observe(topic);
    });
    return () => observer.disconnect();
  }, []);

  // on phones, bring the current topic into the strip; only the strip itself scrolls
  useEffect(() => {
    const strip = list.current;
    const link = strip?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!strip || !link) return;
    const offset = link.getBoundingClientRect().left - strip.getBoundingClientRect().left;
    strip.scrollTo({ left: strip.scrollLeft + offset - 16 });
  }, [active]);

  return (
    <nav className="safety-nav" aria-label={label}>
      <ul ref={list}>
        {topics.map((topic) => (
          <li data-topic={topic.id} key={topic.id}>
            <a href={`#${topic.id}`} aria-current={active === topic.id ? "location" : undefined}>
              {topic.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
