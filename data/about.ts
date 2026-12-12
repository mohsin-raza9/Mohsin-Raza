/**
 * Words and facts for the About page. Edit this file to change the page.
 * Personal details that already exist in data/site.ts are read from there,
 * so they can never disagree with the rest of the site.
 */
import type { ArtName } from "@/components/art";
import { getProject } from "@/data/projects";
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
  heading: "Your idea deserves",
  /** Grey second half of the heading. */
  faint: "more than just code.",
  /** Each paragraph opens with a short bold lead-in, then carries on in regular weight. */
  paragraphs: [
    {
      lead: "I'm Mohsin Raza,",
      rest: "a Full-Stack & AI Developer currently studying Software Engineering and working on freelance development projects.",
    },
    {
      lead: "I enjoy turning ideas into functional digital experiences,",
      rest: "from responsive websites to custom web applications and AI-powered tools.",
    },
    {
      lead: "My approach is simple:",
      rest: "understand the problem, build the right solution and make sure every detail works as it should.",
    },
  ],
} as const;

/**
 * Real projects shown under the introduction, one for each thing the text
 * mentions: a website, a web application and an AI tool. Slugs come from
 * data/projects.ts, so a name or picture changed there changes here too.
 */
const introSlugs = ["fitness-calculator", "gameverse", "spam-detection"] as const;

export const aboutIntroProjects = introSlugs.map((slug) => {
  const project = getProject(slug);
  if (!project) throw new Error(`data/about.ts: no project called "${slug}"`);
  const { name, category, art, image } = project;
  return { slug, name, category, art, image };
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
