import Link from "next/link";
import {
  Activity,
  Gavel,
  MapPinned,
  ShieldCheck,
  Shirt,
  type LucideIcon,
} from "lucide-react";
import { content, type Locale } from "@/lib/content";
import { chromeContent, projectLinks, siteLinks, type ProjectId } from "@/lib/chrome-content";
import { BrandLogo } from "@/components/brand-logo";
import { NavGroup, SiteMenu } from "@/components/site-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { TrackedLink } from "@/components/analytics-events";

/** The menu entry for the page the visitor is on, marked as current. */
export type SiteHeaderPage =
  | "home"
  | "tracker"
  | "map"
  | "march"
  | "scandals"
  | "safety"
  | "shirts"
  | "about";

const projectIcons: Record<ProjectId, LucideIcon> = {
  tracker: Activity,
  map: MapPinned,
  scandals: Gavel,
  safety: ShieldCheck,
  shirts: Shirt,
};

/**
 * The sticky bar on every page: wordmark, protests, projects and about us, then
 * language, theme and join.
 */
export function SiteHeader({
  locale,
  altLangHref,
  placement,
  current,
}: {
  locale: Locale;
  /** the same page in the other language */
  altLangHref: string;
  /** analytics label for the language switch, e.g. "tracker_header" */
  placement: string;
  current?: SiteHeaderPage;
}) {
  const t = content[locale];
  const c = chromeContent[locale];
  const links = siteLinks(locale);
  const projects = projectLinks(locale);

  return (
    <header className="topbar">
      <BrandLogo locale={locale} />
      <SiteMenu openLabel={t.nav.menuOpen} closeLabel={t.nav.menuClose}>
        <nav className="site-menu" aria-label={c.menuLabel}>
          <Link href={links.history} aria-current={current === "march" ? "page" : undefined}>
            {c.protests}
          </Link>
          <NavGroup label={c.projects} active={projects.some(({ id }) => id === current)}>
            {projects.map(({ id, href, label }) => {
              const Icon = projectIcons[id];
              return (
                <Link key={id} href={href} aria-current={id === current ? "page" : undefined}>
                  <Icon aria-hidden="true" size={18} />
                  <span>
                    <strong>{label}</strong>
                    <small>{c.menu[id]}</small>
                  </span>
                </Link>
              );
            })}
          </NavGroup>
          <Link href={links.about} aria-current={current === "about" ? "page" : undefined}>{c.about}</Link>
        </nav>
        <div className="topbar-icons">
          <Link
            className="topbar-join"
            href={current === "home" ? "#pledge" : links.pledge}
            title={t.nav.pledge}
          >
            {c.join}
          </Link>
          <TrackedLink
            className="lang-switch"
            href={altLangHref}
            aria-label={t.altLangLabel}
            eventName="Language Switched"
            eventProperties={{ from: locale, to: locale === "sq" ? "en" : "sq", placement }}
          >
            {locale === "sq" ? "EN" : "SQ"}
          </TrackedLink>
          <ThemeToggle label={c.theme} />
        </div>
      </SiteMenu>
    </header>
  );
}
