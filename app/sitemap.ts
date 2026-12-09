import type { MetadataRoute } from "next";
import { participation } from "@/data/participation";
import { SITE_URL } from "@/lib/metadata";
import { dayPath } from "@/lib/pulsi-days";

/** Albanian routes; each has an English twin under /en. */
const ROUTES = ["/", "/pulsi", "/pulsi/metodologjia", "/harta", "/marshimi", "/siguria", "/liste_vuajtjesh", "/veshja", "/te-folurit", "/contact", "/privacy"];

const PRIORITY: Record<string, number> = { "/": 1, "/pulsi": 0.9, "/harta": 0.8, "/marshimi": 0.8, "/siguria": 0.8, "/liste_vuajtjesh": 0.7 };

export default function sitemap(): MetadataRoute.Sitemap {
  const lastDay = new Date(`${participation[participation.length - 1].date}T23:59:00Z`);
  const pages = ROUTES.flatMap((path) => {
    const sq = `${SITE_URL}${path === "/" ? "" : path}`;
    const en = `${SITE_URL}${path === "/" ? "/en" : `/en${path}`}`;
    const languages = { sq, en, "x-default": sq };
    const live = path === "/" || path === "/pulsi";
    const entry = {
      ...(live && { lastModified: lastDay }),
      changeFrequency: live ? ("daily" as const) : ("weekly" as const),
      priority: PRIORITY[path] ?? 0.5,
      alternates: { languages },
    };
    return [
      { url: sq, ...entry },
      { url: en, ...entry },
    ];
  });
  // One page per protest day in each language.
  const days = participation.flatMap((d) => {
    const sq = `${SITE_URL}${dayPath(d.date, "sq")}`;
    const en = `${SITE_URL}${dayPath(d.date, "en")}`;
    const entry = { changeFrequency: "monthly" as const, priority: 0.4, alternates: { languages: { sq, en, "x-default": sq } } };
    return [
      { url: sq, ...entry },
      { url: en, ...entry },
    ];
  });
  return [...pages, ...days];
}
