/**
 * What the Case studies pages are built from. The projects themselves live in data/projects.ts
 * (reshaped for the Work page in data/work.ts); what is written about each one for a case study
 * lives in data/case-study-entries.ts. This file puts the two together: the list of cards, the
 * category filters and their counts, and the pages at /case-studies/<slug>, are all worked out
 * from that one list.
 *
 * Nothing here is made up. Every sentence comes from what the project's own write-up and
 * repository say. A case study that has no verified business result uses a plain fact about the
 * project instead of a figure such as revenue, traffic or conversion. A field that is not
 * confirmed is left out.
 *
 * The slug of a case study is the slug of its project. A project has a card as soon as it has an
 * entry, and a page once its entry has a `detail` block; nothing links to a page that does not exist.
 */
import { type FilterRule, visibleFilters } from "@/lib/work/filters";
import { type CaseStudyDetail, type CaseStudyEntry, type CaseStudyKind, caseStudyEntries } from "./case-study-entries";
import { getProject, type Project } from "./projects";
import { work, workFilterRules, type WorkProject } from "./work";

export type { CaseStudyDetail, CaseStudyHighlight, CaseStudyKind, CaseStudyResult, CaseStudyStep } from "./case-study-entries";

/** How each kind reads on a card. */
export const CASE_STUDY_KIND_LABEL: Record<CaseStudyKind, string> = {
  Freelance: "Freelance project",
  Personal: "Personal project",
  Team: "Team project",
  Research: "Research project",
  Concept: "Concept",
  Internship: "Internship project",
};

export interface CaseStudy extends CaseStudyEntry {
  /** Same as the project's slug. The page lives at /case-studies/<slug>. */
  slug: string;
  /** The project as the Work page shows it: picture, status, technologies, links. */
  project: WorkProject;
  /** The full write-up of the project (problem and what was built). */
  story: Project["caseStudy"];
}

/** A case study that has a page: its `detail` is written. */
export type PublishedCaseStudy = CaseStudy & { detail: CaseStudyDetail };

function toCaseStudy(project: WorkProject): CaseStudy | undefined {
  const entry = caseStudyEntries[project.slug];
  const source = getProject(project.slug);
  return entry && source ? { slug: project.slug, project, story: source.caseStudy, ...entry } : undefined;
}

/**
 * Every case study, in the order of `caseStudyEntries`. A project with no entry has no case study
 * yet and is left out, so the page never shows a card with nothing written about it.
 */
export const caseStudies: CaseStudy[] = Object.keys(caseStudyEntries).flatMap((slug) => {
  const project = work.find((candidate) => candidate.slug === slug);
  const study = project && toCaseStudy(project);
  return study ? [study] : [];
});

/** One case study by slug. */
export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}

export function hasPage(study: CaseStudy): study is PublishedCaseStudy {
  return study.detail !== undefined;
}

/** The case studies that have a page at /case-studies/<slug>. */
export const publishedCaseStudies: PublishedCaseStudy[] = caseStudies.filter(hasPage);

/** One case study that has a page, by slug. An unknown slug, or a project with no page yet, gives nothing. */
export function getPublishedCaseStudy(slug: string): PublishedCaseStudy | undefined {
  return publishedCaseStudies.find((study) => study.slug === slug);
}

/* ---------- category filters ---------- */

/**
 * The filters, in the order they appear. The web, AI, SEO, mobile and desktop rules are the Work
 * page's own, applied to each case study's project, so a project sits in the same category on
 * both pages. "Client work" is for a case study marked as freelance (or a client site on the Work
 * page). A filter is only shown while a case study matches it, so "Mobile" and "Client work" stay
 * hidden until a project that belongs there is added.
 */
const fromWork = (id: string): FilterRule<CaseStudy> => {
  const rule = workFilterRules.find((candidate) => candidate.id === id);
  if (!rule) throw new Error(`No Work page filter called "${id}"`);
  return { id: rule.id, label: rule.label, matches: (study) => rule.matches(study.project) };
};

export const caseStudyFilterRules: FilterRule<CaseStudy>[] = [
  fromWork("web"),
  fromWork("ai"),
  fromWork("seo"),
  fromWork("mobile"),
  { id: "client", label: "Client work", matches: (study) => study.kind === "Freelance" || study.project.clientSite === true },
  fromWork("desktop"),
];

/** "All", then every filter that has at least one case study, each with its count. */
export const caseStudyFilters = visibleFilters(caseStudies, caseStudyFilterRules);

/* ---------- hero ---------- */

export const caseStudiesHero = {
  /** The small pill above the heading. */
  label: "Case studies",
  heading: "Real projects.",
  faint: "Real problems solved.",
  text: "A closer look at the websites, applications and AI solutions I’ve built, the problems behind them and how each project came together.",
} as const;

/* ---------- closing call to action ---------- */

/**
 * The last panel of the page. It is a plain link to the contact form: no booking system, no
 * calendar. The heading reads "Want results like these?"; its last word is set in grey.
 */
export const caseStudiesCta = {
  heading: "Want results like",
  faint: "these?",
  text: "Have a project in mind? Let’s talk about what you want to build and explore the right solution.",
  button: { label: "Start a Project", href: "/contact" },
} as const;

/**
 * The closing panel of a case study page. Same black panel and the same plain link to the contact
 * form as the list page; the heading ends with the project's name (see CaseStudyCta).
 */
export const caseStudyPageCta = {
  heading: "Want results like",
  text: "Have a project in mind? Let’s discuss what you want to build.",
  button: { label: "Start a Project", href: "/contact" },
} as const;
