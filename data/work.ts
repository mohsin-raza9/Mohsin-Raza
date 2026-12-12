/**
 * Everything the Work page shows. The projects themselves live in data/projects.ts
 * (one source of truth, also used by the home page); this file reshapes them for the
 * Work page, adds the few fields that file does not have, and counts the hero numbers.
 *
 * Nothing here is made up: a field a project does not have is left out, and a number
 * that has no data behind it stays empty until the data is added.
 */
import type { ArtName } from "@/components/art";
import { site } from "./site";
import { projects, type Category, type Project, type ProjectStatus } from "./projects";

/** What kind of thing a project is: the small line above its name on a card. */
export type ProjectType =
  | "Website"
  | "Online store"
  | "Web app"
  | "AI & automation"
  | "Machine learning app"
  | "Data automation"
  | "Desktop app"
  | "SEO website";

export interface WorkProject {
  slug: string;
  name: string;
  category: Category;
  /** Short description. */
  summary: string;
  /** Illustration from components/art; shown whenever there is no screenshot. */
  art: ArtName;
  /** Optional screenshot, for example "/renders/my-file.png" (4:3 works best). */
  image?: string;
  technologies: string[];
  status: ProjectStatus;
  type: ProjectType;
  /** For example "Team project". */
  note?: string;
  liveUrl?: string;
  /** The source code on GitHub. */
  githubUrl?: string;
  /** The case study page for this project, once it exists. */
  caseStudyUrl?: string;
  /** The year it was built. Left out until it is confirmed. */
  year?: number;
  /** Where the client or user is. Left out until it is confirmed. */
  country?: string;
}

/** The type of a project when its entry below does not say. */
const TYPE_OF_CATEGORY: Record<Category, ProjectType> = {
  "Website Development": "Website",
  "E-commerce": "Online store",
  "Web Applications": "Web app",
  "AI & Automation": "AI & automation",
  "Desktop Apps": "Desktop app",
  SEO: "SEO website",
};

/**
 * The fields data/projects.ts does not have, by slug. Add `year`, `country` or
 * `caseStudyUrl` here only once they are confirmed: the hero numbers count them.
 */
const extras: Record<string, Partial<Pick<WorkProject, "type" | "year" | "country" | "caseStudyUrl">>> = {
  "spam-detection": { type: "Machine learning app" },
  "house-price": { type: "Machine learning app" },
  telemetry: { type: "Data automation" },
};

function toWorkProject(project: Project): WorkProject {
  const { slug, name, summary, category, art, image, tags, status, note, liveUrl, codeUrl } = project;
  const more = extras[slug] ?? {};
  return {
    slug,
    name,
    category,
    summary,
    art,
    image,
    technologies: tags,
    status,
    type: more.type ?? TYPE_OF_CATEGORY[category],
    note,
    liveUrl,
    githubUrl: codeUrl,
    caseStudyUrl: more.caseStudyUrl,
    year: more.year,
    country: more.country,
  };
}

/** Real work only: design samples are never part of the Work page. */
export const work: WorkProject[] = projects.map(toWorkProject);

/* ---------- hero ---------- */

export const workHero = {
  /** The small pill above the heading. */
  label: site.availability,
  heading: "All",
  faint: "projects",
  text: "Every project I've built, from web apps and machine learning tools to desktop programs and a live SEO site.",
  /** The cards in the stack, back to front. The black card after them shows the count. */
  stack: ["gameverse", "mugisub", "tax-calculator", "fitness-calculator", "spam-detection", "house-price"],
} as const;

/** The stack as projects. A slug that is not in data/projects.ts is skipped. */
export const workStack = workHero.stack.flatMap((slug) => work.find((project) => project.slug === slug) ?? []);

/* ---------- statistics ---------- */

export interface WorkStat {
  label: string;
  /** Used when the value is 1. */
  singular: string;
  /** `null` means no verified data yet: the page shows a dash, never a guess. */
  value: number | null;
}

const countries = new Set(work.flatMap((project) => (project.country ? [project.country] : [])));
const caseStudies = work.filter((project) => project.caseStudyUrl).length;

export const workStats: WorkStat[] = [
  { label: "Projects", singular: "Project", value: work.length },
  // a country only counts once it is written on a project
  { label: "Countries", singular: "Country", value: countries.size || null },
  // a live website needs both the "Live" status and a working address
  {
    label: "Live websites",
    singular: "Live website",
    value: work.filter((project) => project.status === "Live" && project.liveUrl).length,
  },
  // a case study counts once its page exists
  { label: "Case studies", singular: "Case study", value: caseStudies || null },
];
