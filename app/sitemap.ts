import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { navLinks } from "@/data/site";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...navLinks.map((link) => link.href), ...projects.map((project) => `/case-studies/${project.slug}`)];
  return paths.map((path) => ({ url: `${siteUrl}${path === "/" ? "" : path}` }));
}
