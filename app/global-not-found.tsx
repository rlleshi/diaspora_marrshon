import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { PageHero } from "@/components/page-hero";
import { fontClassName, themeScript } from "@/components/root-document";
import "./flamingo-tokens.css";
import "./globals.css";
import "./flamingo.css";

// The site has two root layouts (app/(sq) and app/en), so an unknown URL has no
// layout to render inside; this page carries its own <html>.
export const metadata: Metadata = {
  title: "404 | Flamingo Revolution Diaspora",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="sq" className={fontClassName} data-theme="light" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <div className="site-shell">
          <header className="topbar">
            <BrandLogo locale="sq" />
          </header>
          <main id="main" tabIndex={-1}>
            <PageHero
              eyebrow="404"
              title="Kjo faqe nuk u gjet."
              lead={<span lang="en">This page could not be found.</span>}
            >
              <div className="page-hero-actions">
                <Link className="button button-primary" href="/">
                  Kthehu te faqja kryesore
                </Link>
                <Link className="button button-secondary" href="/en" lang="en">
                  Back to the homepage
                </Link>
              </div>
            </PageHero>
          </main>
        </div>
      </body>
    </html>
  );
}
