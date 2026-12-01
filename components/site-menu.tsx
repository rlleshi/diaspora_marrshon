"use client";

import { useEffect, useId, useRef, useState, type PointerEvent, type ReactNode, type RefObject } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

/** While open, Escape and any click or focus outside `panel` and `toggle` close it. */
function useDismiss(
  open: boolean,
  close: () => void,
  panel: RefObject<HTMLElement | null>,
  toggle: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // a focused link is about to vanish with the panel: hand focus back to the button
      if (panel.current?.contains(document.activeElement)) toggle.current?.focus();
      close();
    };
    const onOutside = (e: Event) => {
      const target = e.target as Node;
      if (!panel.current?.contains(target) && !toggle.current?.contains(target)) close();
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  });
}

/** The header's links and controls: a row on wide screens, behind a menu button below that. */
export function SiteMenu({
  openLabel,
  closeLabel,
  children,
}: {
  openLabel: string;
  closeLabel: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useDismiss(open, () => setOpen(false), panelRef, toggleRef);

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        <span aria-hidden="true">Menu</span>
      </button>
      {/* following a link (some jump within the page) closes the panel */}
      <div
        ref={panelRef}
        id="site-menu"
        className={`topbar-actions${open ? " is-open" : ""}`}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        {children}
      </div>
    </>
  );
}

/** A dropdown of links inside the main menu. */
export function NavGroup({
  label,
  active,
  children,
}: {
  label: string;
  /** one of its pages is the current one */
  active: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useDismiss(open, () => setOpen(false), panelRef, toggleRef);

  // wide screens open on hover too; touch, keyboard and the narrow menu toggle by click
  const hovers = (e: PointerEvent) =>
    e.pointerType === "mouse" && window.matchMedia("(min-width: 1101px)").matches;
  const hovered = useRef(false);

  return (
    <div
      className="nav-group"
      onPointerEnter={(e) => {
        if (!hovers(e)) return;
        hovered.current = true;
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (!hovers(e)) return;
        hovered.current = false;
        setOpen(false);
      }}
    >
      <button
        ref={toggleRef}
        type="button"
        className={`nav-group-trigger${active ? " is-active" : ""}`}
        aria-expanded={open}
        aria-controls={id}
        onClick={(e) => setOpen((o) => (hovered.current && e.detail > 0 ? true : !o))}
      >
        {label}
        <ChevronDown aria-hidden="true" size={15} />
      </button>
      <div
        ref={panelRef}
        id={id}
        className="nav-group-menu"
        hidden={!open}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        {children}
      </div>
    </div>
  );
}
