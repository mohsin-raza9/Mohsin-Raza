/**
 * What the Case studies page is built from. The projects themselves live in data/projects.ts
 * (reshaped for the Work page in data/work.ts); this file adds only what a case study needs on
 * top: the kind of project, the "from → to" line and one short highlight.
 *
 * Nothing here is made up. A case study that has no verified business result uses a plain fact
 * about the project as its highlight (what was built, how many parts it has) instead of a number
 * such as revenue, traffic or conversion. A field that is not confirmed is left out.
 *
 * The slug of a case study is the slug of its project. The detail pages are built later at
 * /case-studies/<slug>; until they exist, nothing links to them.
 */
import { getProject, type Project } from "./projects";
import { work, type WorkProject } from "./work";

/** Who the project was for. Only set where it is written down; a missing kind is shown as nothing, never guessed. */
export type CaseStudyKind = "Freelance" | "Personal" | "Team" | "Research" | "Concept" | "Internship";

/** How each kind reads on a card. */
export const CASE_STUDY_KIND_LABEL: Record<CaseStudyKind, string> = {
  Freelance: "Freelance project",
  Personal: "Personal project",
  Team: "Team project",
  Research: "Research project",
  Concept: "Concept",
  Internship: "Internship project",
};

/** The big line on a card. Not a business result: a short fact about the project. */
export interface CaseStudyHighlight {
  /** A word or a small number, for example "3". */
  value: string;
  /** What it counts or names. */
  label: string;
}

export interface CaseStudy {
  /** Same as the project's slug. The detail page will live at /case-studies/<slug>. */
  slug: string;
  /** The project as the Work page shows it: picture, status, technologies, links. */
  project: WorkProject;
  /** The full write-up of the project (problem and what was built), for the detail page later. */
  story: Project["caseStudy"];
  kind?: CaseStudyKind;
  /** The situation before the project. */
  from: string;
  /** What the project made possible. */
  to: string;
  highlight: CaseStudyHighlight;
}

/** What is written about each project, by slug, in the order the cards appear. */
const entries: Record<string, Pick<CaseStudy, "kind" | "from" | "to" | "highlight">> = {
  "fitness-calculator": {
    kind: "Team",
    from: "A calculator and its explanation on separate pages",
    to: "The tool and the guide together, found through search",
    highlight: { value: "Live", label: "Calculators with long-form guides" },
  },
  "tax-calculator": {
    kind: "Team",
    from: "Tax bands applied by hand",
    to: "Take-home pay for one year or several",
    highlight: { value: "2", label: "Versions: single-year and multi-year" },
  },
  appna: {
    kind: "Team",
    from: "Members, roles and meetings kept apart",
    to: "One app with sign-in for the right people",
    highlight: { value: "Sign-in", label: "Registration, login, refresh tokens and logout" },
  },
  "transport-hub": {
    kind: "Team",
    from: "Maps, sign-in and dashboards in separate places",
    to: "One platform with a dashboard for each kind of user",
    highlight: { value: "3", label: "Separate areas: users, drivers and admins" },
  },
  mugisub: {
    kind: "Team",
    from: "Subtitles hard to find",
    to: "Filed by show, season and episode",
    highlight: { value: "Admin", label: "Panel for adding shows and news" },
  },
  gameverse: {
    from: "A long game list to scroll through",
    to: "Something to play in a few taps",
    highlight: { value: "5", label: "Home sections, including continue playing" },
  },
  "python-tools": {
    kind: "Internship",
    from: "An internship brief for working tools",
    to: "Three desktop tools with real interfaces and stored data",
    highlight: { value: "3", label: "Tools: BMI tracker, password generator, chat app" },
  },
  telemetry: {
    from: "Two device formats for the same readings",
    to: "One clean shape that can be compared",
    highlight: { value: "2 → 1", label: "Formats unified, checked with unit tests" },
  },
  "spam-detection": {
    from: "Spam and real mail that look alike",
    to: "A trained model that sorts a message in a moment",
    highlight: { value: "scikit-learn", label: "Classifier behind a Streamlit app" },
  },
  "house-price": {
    kind: "Personal",
    from: "A price estimate that means asking around",
    to: "A starting point from a model trained on past data",
    highlight: { value: "Regression", label: "Model that estimates a price from the inputs" },
  },
};

function toCaseStudy(project: WorkProject): CaseStudy | undefined {
  const entry = entries[project.slug];
  const source = getProject(project.slug);
  return entry && source ? { slug: project.slug, project, story: source.caseStudy, ...entry } : undefined;
}

/**
 * Every case study, in the order of `entries`. A project with no entry above has no case study
 * yet and is left out, so the page never shows a card with nothing written about it.
 */
export const caseStudies: CaseStudy[] = Object.keys(entries).flatMap((slug) => {
  const project = work.find((candidate) => candidate.slug === slug);
  const study = project && toCaseStudy(project);
  return study ? [study] : [];
});

/** One case study by slug, for the detail pages that come later. */
export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}

/* ---------- hero ---------- */

export const caseStudiesHero = {
  /** The small pill above the heading. */
  label: "Case studies",
  heading: "Real projects.",
  faint: "Real problems solved.",
  text: "A closer look at the websites, applications and AI solutions I’ve built, the problems behind them and how each project came together.",
} as const;
