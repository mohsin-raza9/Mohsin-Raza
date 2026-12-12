/**
 * Words and facts for the About page. Edit this file to change the page.
 * Personal details that already exist in data/site.ts are read from there,
 * so they can never disagree with the rest of the site.
 */
import type { ArtName } from "@/components/art";
import { getProject } from "@/data/projects";
import { showcase } from "@/data/showcase";
import { site } from "@/data/site";

export const aboutHero = {
  /** The small pill above the heading. */
  label: "About Mohsin",
  heading: "I build websites that rank on Google and bring you",
  /** Grey second half of the heading. */
  faint: "orders.",
  text: "I'm Mohsin, a Full-Stack & AI Developer and Software Engineering student. I build modern websites, web applications and intelligent solutions with a focus on clean design and useful functionality.",
  primary: { label: "Explore My Work", href: "/work" },
  secondary: { label: "Let's Talk", href: "/contact" },
} as const;

/** Floating labels around the cards. Colours are the site's accents. */
export const aboutTags = [
  { text: "@Lahore", color: "var(--color-blue)" },
  { text: "AI-Powered Solutions", color: "var(--color-purple)" },
  { text: "SEO", color: "var(--color-green)" },
  { text: "Software Engineer", color: "var(--color-orange)" },
] as const;

/** The two tilted project cards behind the profile card (pictures from components/art). */
export const aboutCards: { left: ArtName; right: ArtName } = { left: "game", right: "toolkit" };

/** The dark profile card in the middle. Only facts that are true and on record. */
export const aboutProfile = {
  name: ["Mohsin", "Raza"],
  role: "Full-Stack & AI Developer",
  status: "Available",
  facts: [
    { label: "Based in", value: site.location.split(",")[0] },
    { label: "Studying", value: "Software Engineering" },
    { label: "Working since", value: site.careerStart.slice(0, 4) },
    { label: "Focus", value: "Web · SEO · AI" },
  ],
} as const;

/* ---------- Introduction ---------- */

export const aboutIntro = {
  /** The solid part wraps onto two lines; the grey part always takes the third. */
  heading: "Your idea deserves more",
  faint: "than just code.",
  /**
   * Three problems a client brings and what I do about each: the website, the
   * automation and the search side. Each opens with a short bold lead-in. No
   * numbers or promises, only what the projects on this site actually show.
   */
  points: [
    {
      lead: "A good-looking site that nobody contacts?",
      rest: "I build fast, clear pages with the call, booking or order step exactly where visitors look for it.",
    },
    {
      lead: "Hours lost on the same repetitive tasks?",
      rest: "I build custom AI tools and automation for the sorting, data clean-up and reporting that eat your week.",
    },
    {
      lead: "Customers can't find you on Google?",
      rest: "I set up clean structure, fast pages and helpful content, so the right people find you when they search.",
    },
  ],
} as const;

/**
 * Three real projects shown under the introduction, one for each point above:
 * a website, a web application and an AI tool. They are the same cards the home
 * page uses (data/showcase.ts), so a name, stack or link changed there changes here too.
 */
const introSlugs = ["fitness-calculator", "gameverse", "spam-detection"] as const;

export const aboutIntroProjects = introSlugs.map((slug) => {
  const card = showcase.find((item) => item.slug === slug);
  if (!card) throw new Error(`data/about.ts: no showcase card called "${slug}"`);
  return card;
});

/* ---------- Development journey ---------- */

export const aboutJourney = {
  heading: "Learning, building",
  faint: "and moving forward.",
  stages: [
    {
      number: "01",
      title: "Building Foundations",
      text: "Developing my understanding of software engineering, programming and modern web technologies.",
      accent: "var(--color-blue)",
    },
    {
      number: "02",
      title: "Turning Ideas Into Projects",
      text: "Applying what I learn through websites, applications and practical development projects.",
      accent: "var(--color-orange)",
    },
    {
      number: "03",
      title: "Exploring What's Next",
      text: "Continuously improving my skills in full-stack development, AI and emerging technologies.",
      accent: "var(--color-green)",
    },
  ],
} as const;

/* ---------- Development process ---------- */

export const aboutProcess = {
  heading: "How I get you results:",
  faint: "my 30/60-day plan",
  /** Small word above each big number. */
  unit: "Step",
  stages: [
    {
      number: "1",
      title: "Free audit",
      text: "Speed, SEO, mobile, and what stops people contacting you.",
    },
    {
      number: "2",
      title: "Build or fix",
      text: "Fast, clear pages with on-page SEO done properly; booking, WhatsApp, call and checkout where they belong.",
    },
    {
      number: "3",
      title: "Grow",
      text: "Google Search Console, SEO blog content, conversion tweaks, monthly report in plain English.",
    },
  ],
  /** The line under the three steps. The audit is free because step 1 says so. */
  closing: {
    text: "The audit comes first, and it's free.",
    link: { label: "Start with the audit", href: "/contact" },
  },
} as const;

/* ---------- Featured projects ---------- */

/** Who a project was for. "Concept" is for design samples that were never real work. */
export type ProjectKind = "Personal project" | "Freelance project" | "Team project" | "Concept";

/** Dot colour for each kind, from the site's accents. */
export const projectKindColor: Record<ProjectKind, string> = {
  "Personal project": "var(--color-purple)",
  "Freelance project": "var(--color-orange)",
  "Team project": "var(--color-blue)",
  Concept: "var(--color-pink)",
};

/**
 * The projects to feature, in order. Name, summary, stack, status, links and
 * what I did are all read from data/projects.ts, so they cannot disagree with
 * the Work page. Only what that file has no room for lives here: the kind,
 * three features and the screenshot.
 *
 * Kinds, and what each rests on:
 * - Team project: data/projects.ts marks it as one.
 * - Personal project: no team note, a single author in the repository (GameVerse),
 *   or the project says it belongs to my own ML series (House Price Predictor).
 *   Change a kind to "Freelance project" here if one of these was done for a client.
 *
 * A screenshot goes in public/about/projects/ (4:3 works best). Without one the
 * project's illustration is shown, as on the home page.
 */
const featuredPlan: {
  slug: string;
  kind: ProjectKind;
  features: [string, string, string];
  screenshot?: { src: string; alt: string; caption: string };
}[] = [
  {
    slug: "fitness-calculator",
    kind: "Team project",
    features: ["Zone 2 heart-rate calculator", "VO2 max calculator", "Long-form guide on the same page as each tool"],
    screenshot: {
      src: "/about/projects/fitness-calculator.webp",
      alt: "The Fitcalculato home page: a search box and cards for the Zone 2 and VO2 max calculators.",
      caption: "Screenshot of the live site",
    },
  },
  {
    slug: "tax-calculator",
    kind: "Team project",
    features: ["Single-year and multi-year calculators", "Charts and a PDF report", "Shareable link, and it keeps working offline"],
    screenshot: {
      src: "/about/projects/tax-calculator.webp",
      alt: "The Pakistan salary and income tax calculator, with a form for the fiscal year and monthly salary beside the result panel.",
      caption: "Screenshot of the running app",
    },
  },
  {
    slug: "mugisub",
    kind: "Team project",
    features: ["Subtitles filed by show, season and episode", "Accounts and downloads", "Admin panel for shows and news"],
  },
  {
    slug: "gameverse",
    kind: "Personal project",
    features: ["Featured picks and a continue-playing row", "Categories such as action and racing", "Search, sidebar and mobile navigation"],
  },
  {
    slug: "spam-detection",
    kind: "Personal project",
    features: ["Paste an email and get a spam or not-spam answer", "A scikit-learn classifier trained on prepared text", "Runs in the browser as a Streamlit app"],
  },
  {
    slug: "house-price",
    kind: "Personal project",
    features: ["Form for bedrooms, bathrooms and living area", "A regression model estimates the price", "Runs in the browser as a Streamlit app"],
  },
];

export const aboutProjects = {
  heading: "Real projects.",
  faint: "Practical solutions.",
  items: featuredPlan.map(({ slug, kind, features, screenshot }) => {
    const project = getProject(slug);
    if (!project) throw new Error(`data/about.ts: no project called "${slug}"`);
    const { name, summary, status, tags, art, caseStudy, liveUrl, codeUrl } = project;

    /* "Team project: ..." and "Part of ..." lines in the case study say who else built it, not what I did */
    const build = caseStudy.build;
    const mine = build.filter((line) => !/^(Team project:|Part of )/.test(line));
    const teamLine = build.find((line) => line.startsWith("Team project:"))?.replace(/^Team project:\s*/, "");
    const team = teamLine ? teamLine.charAt(0).toUpperCase() + teamLine.slice(1) : undefined;
    const aside = build.find((line) => line.startsWith("Part of "));

    /* a demo link only while the project is marked Live, the same rule the home page uses */
    const links: { label: string; href: string }[] = [];
    if (status === "Live" && liveUrl) links.push({ label: "Live site", href: liveUrl });
    if (codeUrl) links.push({ label: "Code on GitHub", href: codeUrl });

    return { slug, name, summary, status, tags, art, kind, features, mine, team, aside, links, screenshot };
  }),
};
