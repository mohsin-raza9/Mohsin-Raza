import type { MetadataRoute } from "next";
import { navLinks } from "@/data/site";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return navLinks
    .filter((link) => !link.href.includes("#"))
    .map((link) => ({ url: `${siteUrl}${link.href === "/" ? "" : link.href}` }));
}
