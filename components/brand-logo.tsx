import Link from "next/link";
import { chromeContent, siteLinks } from "@/lib/chrome-content";
import type { Locale } from "@/lib/content";

/** "Flamingo Diaspora" in the movement's lettering, as one picture; header and footer are always charcoal. */
export function BrandLogo({ locale }: { locale: Locale }) {
  return (
    <Link
      href={siteLinks(locale).home}
      className="brand"
      aria-label={chromeContent[locale].logoAlt}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="brand-logo" src="/brand/flamingo-diaspora-dark.svg" alt="" width={420} height={204} />
    </Link>
  );
}
