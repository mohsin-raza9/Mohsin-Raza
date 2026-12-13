/**
 * What the Case studies page is built from. The projects themselves live in data/projects.ts
 * (reshaped for the Work page in data/work.ts); this file adds only what a case study needs on
 * top: the kind of project, a headline, the problem and what was built, and one short highlight.
 * The cards, the category filters and their counts are all worked out from this one list.
 *
 * Nothing here is made up. Every sentence comes from what the project's own write-up and
 * repository say. A case study that has no verified business result uses a plain fact about the
 * project as its highlight (a feature it has) instead of a figure such as revenue, traffic or
 * conversion. A field that is not confirmed is left out.
 *
 * The slug of a case study is the slug of its project. The detail pages are built later at
 * /case-studies/<slug>; until they exist, nothing links to them.
 */
import { type FilterRule, visibleFilters } from "@/lib/work/filters";
import { getProject, type Project } from "./projects";
import { work, workFilterRules, type WorkProject } from "./work";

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

/** The big line on a card. Not a business result: a short fact about what the project does. */
export interface CaseStudyHighlight {
  /** A short phrase, for example "Admin panel". */
  value: string;
  /** One line that says more about it. */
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
  /** The card's heading, written as the story of the project: "How I built …". */
  title: string;
  /** The problem the project addresses, in one sentence. */
  problem: string;
  /** What was built and how it works, in one sentence. */
  solution: string;
  highlight: CaseStudyHighlight;
}

/** What is written about each project, by slug, in the order the cards appear. */
const entries: Record<string, Pick<CaseStudy, "kind" | "title" | "problem" | "solution" | "highlight">> = {
  "fitness-calculator": {
    kind: "Team",
    title: "How I worked on SEO for a fitness calculator website.",
    problem: "People searching for a Zone 2 or VO2 max calculator want the tool and the explanation together.",
    solution: "I set canonical URLs, fixed the sitemap and built out the long-form guide.",
    highlight: { value: "Calculators with guides", label: "Canonical URLs, sitemap fix and long-form guides" },
  },
  "tax-calculator": {
    kind: "Team",
    title: "How I rebuilt a Pakistan salary and tax calculator.",
    problem: "Working out take-home pay means applying each year’s tax bands by hand.",
    solution: "I rebuilt the calculator as single-year and multi-year versions and added unit tests for the tax engine.",
    highlight: { value: "Multi-year calculator", label: "Single-year and multi-year versions, unit tested" },
  },
  appna: {
    kind: "Team",
    title: "How I built the sign-in system for a members app.",
    problem: "An organisation needs one place for its members, and only the right people should get in.",
    solution: "I built the back-end sign-in, with email verification and password reset.",
    highlight: { value: "Secure sign-in", label: "Registration, login, refresh tokens and logout" },
  },
  "transport-hub": {
    kind: "Team",
    title: "How our team built a transport platform with route maps.",
    problem: "A transport hub needs route maps, sign-in and the right dashboard for each kind of user.",
    solution: "We built it with Google Maps routes and secure sign-in, as a team Final Year Project.",
    highlight: { value: "Role-based dashboards", label: "Separate areas for users, drivers and admins" },
  },
  mugisub: {
    kind: "Team",
    title: "How I built the front end for an anime subtitle library.",
    problem: "Subtitles are easier to find when they are filed by show, season and episode.",
    solution: "I started the front end and built the sidebar, responsive layout and admin panel.",
    highlight: { value: "Admin panel", label: "For adding shows and news" },
  },
  gameverse: {
    title: "How I built a browser game hub that works on phones.",
    problem: "A big game library is slow to browse; players want something to play in a few taps.",
    solution: "I built the home page sections, from featured picks to continue playing.",
    highlight: { value: "Continue playing", label: "Featured, top pick, action and racing sections" },
  },
  "python-tools": {
    kind: "Internship",
    title: "How I built three desktop tools during a Python internship.",
    problem: "The Oasis Infobyte internship asked for working tools with a real interface.",
    solution: "I built a BMI tracker with SQLite history, a password generator and a chat app.",
    highlight: { value: "Three desktop tools", label: "Tkinter interfaces, SQLite storage and a socket chat" },
  },
  telemetry: {
    title: "How I turned two device data formats into one.",
    problem: "Two kinds of devices sent the same readings in different shapes.",
    solution: "I wrote a converter for each, both producing the same output, and tested them.",
    highlight: { value: "Unified data format", label: "Times in milliseconds, locations split into parts" },
  },
  "spam-detection": {
    title: "How I built an AI-powered spam detection application.",
    problem: "Spam and real mail can look alike at a glance.",
    solution: "I trained a scikit-learn classifier on prepared text data and put it behind a Streamlit app.",
    highlight: { value: "Automated classification", label: "scikit-learn model in a Streamlit app" },
  },
  "house-price": {
    kind: "Personal",
    title: "How I created a property price prediction model.",
    problem: "A first price estimate usually means asking around.",
    solution: "I trained a regression model and built a Streamlit form that sends the inputs to it and shows the estimate.",
    highlight: { value: "Price prediction", label: "Regression model with a Streamlit form" },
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
