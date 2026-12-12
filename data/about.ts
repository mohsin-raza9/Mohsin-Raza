/**
 * Words and facts for the About page. Edit this file to change the page.
 * Personal details that already exist in data/site.ts are read from there,
 * so they can never disagree with the rest of the site.
 */
import type { ArtName } from "@/components/art";
import { site } from "@/data/site";

export const aboutHero = {
  /** The small pill above the heading. */
  label: "Full-stack & AI developer",
  heading: "I build websites and digital experiences that turn ideas",
  /** Grey second half of the heading. */
  faint: "into reality.",
  text: "I'm Mohsin, a Full-Stack & AI Developer and Software Engineering student. I build modern websites, web applications and intelligent solutions with a focus on clean design and useful functionality.",
  primary: { label: "Explore My Work", href: "/work" },
  secondary: { label: "Let's Talk", href: "/contact" },
} as const;

/** Floating labels around the cards. Colours are the site's accents. */
export const aboutTags = [
  { text: "Full-Stack Development", color: "var(--color-blue)" },
  { text: "AI-Powered Solutions", color: "var(--color-purple)" },
  { text: "Modern Websites", color: "var(--color-green)" },
  { text: "Web Applications", color: "var(--color-orange)" },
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
    { label: "Focus", value: "Full-stack · AI" },
  ],
} as const;
