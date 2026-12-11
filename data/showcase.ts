/**
 * What the home page shows under "Selected work". It only points at entries in
 * data/projects.ts, so add a project there and then list its slug here.
 */
import type { ArtName } from "@/components/art";
import { getProject, samples, type Category, type ProjectStatus } from "./projects";

export interface ShowcaseCard {
  slug: string;
  name: string;
  summary: string;
  category: Category;
  tags: string[];
  art: ArtName;
  image?: string;
  note?: string;
  /** "Sample" marks a design sample, not real work. */
  status: ProjectStatus | "Sample";
  link: { href: string; label: string };
}

function real(slug: string): ShowcaseCard {
  const project = getProject(slug);
  if (!project) throw new Error(`data/showcase.ts: no project called "${slug}"`);
  const { name, summary, category, tags, art, image, note, status, liveUrl, codeUrl } = project;
  /* a working demo first, then the code, then the work page */
  const href = (status === "Live" && liveUrl) || codeUrl || "/work";
  return { slug, name, summary, category, tags, art, image, note, status, link: { href, label: "View project" } };
}

function sample(slug: string): ShowcaseCard {
  const entry = samples.find((item) => item.slug === slug);
  if (!entry) throw new Error(`data/showcase.ts: no sample called "${slug}"`);
  return { ...entry, status: "Sample", link: { href: "/contact", label: "Ask for one like this" } };
}

/** In reading order: three across on wide screens. */
export const showcase: ShowcaseCard[] = [
  real("gameverse"),
  real("spam-detection"),
  real("house-price"),
  sample("sample-store"),
  real("mugisub"),
  sample("sample-cafe"),
];
