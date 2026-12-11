import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

/** Add a route here when its page is built; the holding pages (/work, /about) are left out. */
const published = ["/", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return published.map((path) => ({ url: `${siteUrl}${path === "/" ? "" : path}` }));
}
