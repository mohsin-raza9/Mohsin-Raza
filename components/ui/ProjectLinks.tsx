import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

const outline =
  "inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-ink bg-white px-4 text-sm font-semibold text-ink transition-colors hover:bg-marigold";

export function ProjectLinks({ project, caseStudy = true }: { project: Project; caseStudy?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {caseStudy && (
        <Link
          href={`/case-studies/${project.slug}`}
          className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-cobalt"
        >
          Case study
          <span className="sr-only"> of {project.name}</span>
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noreferrer" className={outline}>
          Live demo
          <span className="sr-only"> of {project.name}</span>
          <ArrowUpRight aria-hidden className="size-4" />
        </a>
      )}
      {project.codeUrl && (
        <a href={project.codeUrl} target="_blank" rel="noreferrer" className={outline}>
          Code
          <span className="sr-only"> for {project.name}</span>
          <ArrowUpRight aria-hidden className="size-4" />
        </a>
      )}
    </div>
  );
}
