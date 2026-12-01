import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { FlamingoBot } from "@/components/flamingo-bot";
import { flamingoBotOrigin } from "@/lib/flamingo-bot-config";
import { chromeContent } from "@/lib/chrome-content";
import { DEFAULT_IMAGE, SITE_NAME, SITE_URL, siteJsonLd } from "@/lib/metadata";

type Locale = "sq" | "en";

// Space Grotesk for everything, Cormorant Garamond for italic accents; next/font
// serves both from this domain, so no page calls Google.
const body = Space_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-space-grotesk" });
const display = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});
export const fontClassName = `${body.variable} ${display.variable}`;

// Runs before first paint: the saved theme, else the system's. Same key as flamingorevolution.eu.
export const themeScript = `(function(){var t;try{t=localStorage.getItem("flamingo-theme")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;

// Fallbacks only: each page sets its own title, description and preview tags
// through pageMetadata() in lib/metadata.ts.
export function rootMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title:
      locale === "en"
        ? "Flamingo Revolution Diaspora: the diaspora marches in Tirana"
        : "Flamingo Revolution Diaspora: diaspora marshon në Tiranë",
    description:
      locale === "en"
        ? "The Albanian diaspora marches in Tirana for a new Albania."
        : "Diaspora shqiptare marshon në Tiranë për një Shqipëri të re.",
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: locale === "en" ? "en_GB" : "sq_AL",
      images: [DEFAULT_IMAGE],
    },
    twitter: { card: "summary_large_image" },
  };
}

export const rootViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1a1b20",
};

/**
 * The <html> shell shared by the two root layouts: app/(sq) for the Albanian
 * pages and app/en for the English ones, so each sends its own lang attribute.
 */
export function RootDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} className={fontClassName} data-theme="light" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a className="skip-link" href="#main">
          {chromeContent[locale].skip}
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd(locale)) }}
        />
        {children}
        <FlamingoBot botOrigin={flamingoBotOrigin()} />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
