/**
 * "Real work, real numbers." Everything is counted from data/projects.ts,
 * so a number changes only when the projects do.
 */
import { projects, type Category } from "./projects";

const SHORT: Record<Category, string> = {
  "Website Development": "Websites",
  "E-commerce": "Shops",
  "Web Applications": "Web",
  "AI & Automation": "AI",
  "Desktop Apps": "Desktop",
  SEO: "SEO",
};

const using = (tag: string) => projects.filter((project) => project.tags.includes(tag));

export const numbers = {
  total: projects.length,
  python: using("Python").length,
  models: using("scikit-learn").length,
  kinds: [...new Set(projects.map((project) => SHORT[project.category]))],
  nextApps: using("Next.js").map((project) => ({ name: project.name, status: project.status })),
};
