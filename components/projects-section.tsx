import type { Locale } from "@/lib/content";
import { projectCards, projectsContent } from "@/lib/projects-content";
import { CardSlider } from "@/components/card-slider";

/** Homepage, "Projektet": the site's projects as picture cards. */
export function ProjectsSection({ locale }: { locale: Locale }) {
  const c = projectsContent[locale];

  return (
    <section className="section projects-band" id="projects" aria-labelledby="projects-title">
      <div className="section-inner">
        <p className="kicker">{c.kicker}</p>
        <h2 id="projects-title">{c.title}</h2>
        <CardSlider
          labels={{ regionLabel: c.kicker, prevLabel: c.slider.prev, nextLabel: c.slider.next, goToLabel: c.slider.goTo }}
          cards={projectCards(locale).map(({ href, title, body, image }) => ({
            key: title,
            href,
            title,
            body,
            image: { ...image, alt: "" },
          }))}
        />
      </div>
    </section>
  );
}
