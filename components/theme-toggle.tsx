"use client";

import { Moon, Sun } from "lucide-react";

/** Flips data-theme on <html>; the script in RootDocument restores it before first paint. */
export function ThemeToggle({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={label}
      title={label}
      onClick={() => {
        const root = document.documentElement;
        const next = root.dataset.theme === "dark" ? "light" : "dark";
        root.dataset.theme = next;
        try {
          localStorage.setItem("flamingo-theme", next);
        } catch {
          // storage blocked: the choice lasts until the page is reloaded
        }
      }}
    >
      <Sun className="theme-toggle-sun" aria-hidden="true" size={19} />
      <Moon className="theme-toggle-moon" aria-hidden="true" size={19} />
    </button>
  );
}
