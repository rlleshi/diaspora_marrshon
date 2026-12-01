import Link from "next/link";
import type { Locale } from "@/lib/content";
import { chromeContent, projectLinks, siteLinks, type ProjectId } from "@/lib/chrome-content";
import { explainerContent, explainerPhotos, galleryPhotos } from "@/lib/explainer-content";
import { SectionHeading } from "@/components/page-hero";
import { CardSlider } from "@/components/card-slider";

function sliderLabels(locale: Locale, regionLabel: string) {
  const { slider } = explainerContent[locale];
  return { regionLabel, prevLabel: slider.prev, nextLabel: slider.next, goToLabel: slider.goTo };
}

/** Homepage, "Protestat": what the protests are, for someone who has never heard of them. */
export function ExplainerSection({ locale }: { locale: Locale }) {
  const e = explainerContent[locale];
  const links = siteLinks(locale);

  return (
    <section className="section home-section" id="explainer" aria-labelledby="explainer-title">
      <SectionHeading kicker={chromeContent[locale].protests} title={e.title} titleId="explainer-title" />
      <CardSlider
        labels={sliderLabels(locale, e.slider.questions)}
        cards={e.questions.map((question) => ({
          key: question.title,
          image: { ...explainerPhotos[question.photo], alt: e.photoAlts[question.photo] },
          title: question.title,
          body: question.body,
          sources: question.source && [{
            href: question.source.href,
            label: e.readMore.replace("{name}", question.source.name),
          }],
        }))}
      />
      <div className="page-hero-actions">
        <Link className="button button-primary" href={links.demands}>
          {e.links.demands}
        </Link>
        <Link className="button button-secondary" href={`${links.history}#spark`}>
          {e.timelineTitle}
        </Link>
      </div>
    </section>
  );
}

/** Homepage, "Pamje": photos from the protest, and the credits of every photo in the two sliders. */
export function GallerySection({ locale }: { locale: Locale }) {
  const e = explainerContent[locale];

  return (
    <section className="section home-section" id="photos" aria-labelledby="photos-title">
      <SectionHeading kicker={e.photosLabel} title={e.gallery.title} titleId="photos-title" />
      <CardSlider
        labels={sliderLabels(locale, e.gallery.title)}
        cards={galleryPhotos.map((photo, index) => ({
          key: e.gallery.captions[index],
          image: { ...photo, alt: "" },
          title: e.gallery.captions[index],
        }))}
      />
      <details className="photo-credit">
        <summary>
          {e.photosLabel} ({e.photosNote})
        </summary>
        {[...explainerPhotos, ...galleryPhotos].map((photo, index) => (
          <span key={photo.src}>
            {index ? "; " : ""}
            <a href={photo.href} target="_blank" rel="noreferrer">
              {index + 1}. {photo.author}
            </a>
            ,{" "}
            <a href={photo.licenseHref} target="_blank" rel="noreferrer">
              {photo.license}
            </a>
          </span>
        ))}
      </details>
    </section>
  );
}

/** Homepage, "Projektet": the site's projects as cards. */
export function ProjectsSection({ locale }: { locale: Locale }) {
  const c = chromeContent[locale];
  const links = siteLinks(locale);
  const pages = projectLinks(locale);
  // title and line are the menu's own, so the two never differ
  const project = (id: ProjectId) => ({
    title: pages.find((page) => page.id === id)!.label,
    body: c.menu[id],
  });
  const projects = [
    { href: links.tracker, ...project("tracker"), image: { src: "/projects/pulsi-card.jpg", width: 960, height: 583 } },
    { href: links.map, ...project("map"), image: { src: "/map/flamingo-map-preview.jpg", width: 1280, height: 550 } },
    { href: links.scandals, ...project("scandals"), image: { src: "/projects/skandalet-card.jpg", width: 960, height: 720 } },
    { href: links.safety, ...project("safety"), image: { src: "/projects/siguria-topics.jpg", width: 690, height: 517 } },
    { href: links.shirts, ...project("shirts"), image: { src: "/shirts/white-germany.jpg", width: 256, height: 488, contain: true } },
  ];

  return (
    <section className="section home-section" id="projects" aria-labelledby="projects-title">
      <SectionHeading kicker={c.projects} title={c.projectsTitle} titleId="projects-title" />
      <CardSlider
        labels={sliderLabels(locale, c.projects)}
        cards={projects.map(({ href, title, body, image }) => ({
          key: title,
          href,
          title,
          body,
          image: { ...image, alt: "" },
        }))}
      />
    </section>
  );
}
