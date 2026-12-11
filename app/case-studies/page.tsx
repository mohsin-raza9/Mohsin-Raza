import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectVisual } from "@/components/iso/ProjectVisual";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { projects } from "@/data/projects";
import { cn } from "@/lib/cn";
import { toneSurface } from "@/lib/tones";

export const metadata: Metadata = {
  title: "Case studies",
  description: "The problem behind each project and what was built.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHeader title="Case studies" intro="For each project: the problem, what I built and the tools behind it." />
      <ul className="container-page space-y-8 py-16">
        {projects.map((project) => (
          <li key={project.slug}>
            <Reveal>
              <Link
                href={`/case-studies/${project.slug}`}
                className="slab group grid overflow-hidden bg-white transition-transform hover:-translate-y-1 sm:grid-cols-[18rem_1fr]"
              >
                <div className={cn("h-52 border-b-2 border-ink p-3 sm:h-auto sm:min-h-56 sm:border-b-0 sm:border-r-2", toneSurface[project.tone])}>
                  <ProjectVisual project={project} />
                </div>
                <div className="flex flex-col items-start justify-center gap-3 p-6 sm:p-8">
                  <StatusBadge status={project.status} />
                  <h2 className="text-3xl font-bold leading-tight">{project.name}</h2>
                  <p className="max-w-xl leading-relaxed text-muted">{project.caseStudy.problem}</p>
                  <span className="inline-flex items-center gap-2 font-semibold text-cobalt">
                    Read case study
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </>
  );
}
