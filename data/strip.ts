/**
 * The strip under the hero. Every number is counted from data/projects.ts,
 * so nothing here can drift from the projects the site actually lists.
 */
import { projects } from "./projects";

/** File formats and skills are not tools, so they are left out of the row. */
const NOT_TOOLS = new Set(["JSON", "SEO"]);

export const tools = [...new Set(projects.flatMap((project) => project.tags))].filter((tag) => !NOT_TOOLS.has(tag));

export const intro = "From the first sketch to the finished build: websites, web apps and machine learning tools.";

export const stats = [
  { value: projects.length, label: "Projects in this portfolio" },
  { value: projects.filter((project) => project.codeUrl).length, label: "With code on GitHub" },
  { value: tools.length, label: "Tools used across them" },
];
