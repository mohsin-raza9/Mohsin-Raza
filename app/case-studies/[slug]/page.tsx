import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ProjectVisual } from "@/components/iso/ProjectVisual";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProjectLinks } from "@/components/ui/ProjectLinks";
import { Reveal } from "@/components/ui/Reveal";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Tags } from "@/components/ui/Tags";
import { getProject, projects } from "@/data/projects";
import { cn } from "@/lib/cn";
import { toneSurface } from "@/lib/tones";

interface Params {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: project.name, description: project.summary } : {};
}

export default async function CaseStudyPage({ params }: Params) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <>
      <PageHeader title={project.name} intro={project.summary}>
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={project.status} />
          <ProjectLinks project={project} caseStudy={false} />
        </div>
      </PageHeader>

      <article className="container-page py-16">
        <div className={cn("slab h-64 p-5 sm:h-[26rem]", toneSurface[project.tone])}>
          <ProjectVisual project={project} />
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <h2 className="text-3xl font-bold">The problem</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{project.caseStudy.problem}</p>
            <h2 className="mt-10 text-3xl font-bold">Tools</h2>
            <div className="mt-4">
              <Tags items={project.tags} />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="text-3xl font-bold">What I built</h2>
            <ul className="mt-5 space-y-4">
              {project.caseStudy.build.map((item) => (
                <li key={item} className="flex gap-4 rounded-2xl border-2 border-ink bg-white p-5 leading-relaxed">
                  <span aria-hidden className="mt-1.5 size-3 shrink-0 rounded-[3px] bg-marigold ring-1 ring-ink" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Link
          href={`/case-studies/${next.slug}`}
          className="group mt-16 flex items-center justify-between gap-4 border-t-2 border-ink pt-8"
        >
          <span>
            <span className="block text-muted">Next case study</span>
            <span className="font-display text-2xl font-bold sm:text-3xl">{next.name}</span>
          </span>
          <ArrowRight aria-hidden className="size-8 shrink-0 transition-transform group-hover:translate-x-2" />
        </Link>
      </article>
    </>
  );
}
