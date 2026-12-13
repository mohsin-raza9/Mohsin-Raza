import Image from "next/image";
import { TransportArt } from "@/components/about/TransportArt";
import { Artwork, artwork } from "@/components/art";
import type { WorkProject } from "@/data/work";

/** The colour the project's illustration is drawn on, so a wider frame can continue it past the drawing. */
export function pictureColor(project: WorkProject): string {
  return project.picture === "transport" ? "#2f6bff" : artwork[project.art].bg;
}

/**
 * The project's picture: a real screenshot when it has one (`image`), else its illustration. The
 * illustrations are drawn on a square canvas, so this fills the square it is put in; the hero
 * centres that square in a wider frame of the same colour.
 */
export function CaseStudyPicture({ project, alt, sizes, priority }: { project: WorkProject; alt: string; sizes: string; priority?: boolean }) {
  if (project.image) {
    return <Image src={project.image} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />;
  }
  return project.picture === "transport" ? <TransportArt /> : <Artwork name={project.art} />;
}
