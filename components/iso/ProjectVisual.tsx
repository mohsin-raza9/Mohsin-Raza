import Image from "next/image";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";
import { IsoScene } from "./IsoScene";

/**
 * The picture for a project: your own render if `project.image` is set,
 * otherwise the drawn isometric scene. Give the parent a height.
 */
export function ProjectVisual({ project, className }: { project: Project; className?: string }) {
  return (
    <div className={cn("relative size-full", className)}>
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.name} preview`}
          fill
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-contain"
        />
      ) : (
        <IsoScene name={project.scene} className="absolute inset-0 size-full" />
      )}
    </div>
  );
}
