/**
 * Everything the Work page shows. The projects themselves live in data/projects.ts
 * (one source of truth, also used by the home page); this file reshapes them for the
 * Work page, adds the few fields that file does not have, and counts the hero numbers.
 *
 * Nothing here is made up: a field a project does not have is left out, and a number
 * that has no data behind it stays empty until the data is added.
 */
import type { ArtName } from "@/components/art";
import { type FilterRule, visibleFilters } from "@/lib/work/filters";
import { countProjects } from "@/lib/work/stats";
import { site } from "./site";
import { caseStudyEntries } from "./case-study-entries";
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

/** What a card says about where a project stands. "Concept" is for a project that is only an idea or a design. */
export type WorkStatus = ProjectStatus | "Concept";

export interface WorkProject {
  slug: string;
  name: string;
  category: Category;
  /** Short description. */
  summary: string;
  /** Illustration from components/art; shown whenever there is no screenshot. */
  art: ArtName;
  /** A drawing that is not in the art kit and replaces `art` on the card: "transport" is components/about/TransportArt. */
  picture?: "transport";
  /** Optional screenshot, for example "/renders/my-file.png" (4:3 works best). */
  image?: string;
  technologies: string[];
  status: WorkStatus;
  type: ProjectType;
  /** For example "Team project". */
  note?: string;
  liveUrl?: string;
  /** The source code on GitHub. */
  githubUrl?: string;
  /** The case study page for this project: "/case-studies/<slug>" once its case study has a page, nothing before that. */
  caseStudyUrl?: string;
  /** The year it was built. Left out until it is confirmed. */
  year?: number;
  /** Where the client or user is. Left out until it is confirmed. */
  country?: string;
  /** True only for work done for a client. Nothing is marked yet, so the "Client sites" filter stays hidden. */
  clientSite?: boolean;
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
 * The fields data/projects.ts does not have, by slug. Add `year`, `country` or `clientSite` here only
 * once they are confirmed: the numbers and the filters count them. `caseStudyUrl` is not written here:
 * a project gets one by itself as soon as its entry in data/case-study-entries.ts has a `detail` block.
 */
const extras: Record<string, Partial<Pick<WorkProject, "type" | "picture" | "year" | "country" | "caseStudyUrl" | "clientSite">>> = {
  "spam-detection": { type: "Machine learning app" },
  "house-price": { type: "Machine learning app" },
  telemetry: { type: "Data automation" },
  // data/projects.ts needs a name from the art kit, which has no transport drawing; the About page has one
  "transport-hub": { picture: "transport" },
};

/** The case study page of a project, or nothing while its case study has no page (so no link leads to a missing page). */
function caseStudyPath(slug: string): string | undefined {
  return caseStudyEntries[slug]?.detail ? `/case-studies/${slug}` : undefined;
}

function toWorkProject(project: Project): WorkProject {
  const { slug, name, summary, category, art, image, tags, status, note, liveUrl, codeUrl } = project;
  const more = extras[slug] ?? {};
  return {
    slug,
    name,
    category,
    summary,
    art,
    picture: more.picture,
    image,
    technologies: tags,
    status,
    type: more.type ?? TYPE_OF_CATEGORY[category],
    note,
    liveUrl,
    githubUrl: codeUrl,
    caseStudyUrl: more.caseStudyUrl ?? caseStudyPath(slug),
    year: more.year,
    country: more.country,
    clientSite: more.clientSite,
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

const counts = countProjects(work);

export const workStats: WorkStat[] = [
  { label: "Total projects", singular: "Total project", value: counts.total },
  // a country only counts once it is written on a project
  { label: "Countries", singular: "Country", value: counts.countries || null },
  // a live website needs both the "Live" status and a working web address
  { label: "Live websites", singular: "Live website", value: counts.liveWebsites },
  // a case study counts once its page address is written on a project
  { label: "Case studies", singular: "Case study", value: counts.caseStudies || null },
];

/* ---------- category filters ---------- */

/** Technologies that make a project a mobile app. None of the projects uses one yet. */
const MOBILE_TECHNOLOGIES = ["React Native", "Expo", "Flutter", "Android", "iOS", "Kotlin", "Swift"];

/**
 * The filters, in the order they appear. A filter is only shown while a project matches it, so
 * "Mobile" and "Client sites" stay hidden until a project that belongs there is added.
 * A project can be in more than one filter: a website built for search is in both "Web" and "SEO".
 */
export const workFilterRules: FilterRule<WorkProject>[] = [
  {
    id: "web",
    label: "Web",
    matches: (project) => ["Website Development", "E-commerce", "Web Applications", "SEO"].includes(project.category),
  },
  { id: "seo", label: "SEO", matches: (project) => project.category === "SEO" || project.technologies.includes("SEO") },
  { id: "ai", label: "AI & ML", matches: (project) => project.category === "AI & Automation" },
  {
    id: "mobile",
    label: "Mobile",
    matches: (project) => project.technologies.some((technology) => MOBILE_TECHNOLOGIES.includes(technology)),
  },
  { id: "client", label: "Client sites", matches: (project) => project.clientSite === true },
  { id: "desktop", label: "Desktop", matches: (project) => project.category === "Desktop Apps" },
];

/** The filters to show: "All", then every filter that has at least one project. */
export const workFilters = visibleFilters(work, workFilterRules);

/* ---------- closing call to action ---------- */

/** The last panel of the page. It is a plain link to the contact form: no booking system. */
export const workCta = {
  tag: "Next on the list",
  heading: "Your project",
  faint: "could be next.",
  text: "Have an idea in mind? Let’s talk about what you want to build.",
  button: { label: "Start a Project", href: "/contact" },
};
