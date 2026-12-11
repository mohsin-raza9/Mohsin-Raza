import Link from "next/link";
import { ProjectVisual } from "@/components/iso/ProjectVisual";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { getStats } from "@/lib/stats";
import { toneSurface } from "@/lib/tones";

/** Project preview row, a short quote and four numbers. */
export function Showcase() {
  return (
    <section aria-label="Project previews and numbers" className="container-page py-20">
      <ul className="-mx-5 flex snap-x scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
        {projects.slice(0, 5).map((project, index) => (
          <li key={project.slug} className={cn("w-[68%] shrink-0 snap-start sm:w-[38%] lg:w-auto", index % 2 === 1 && "lg:mt-10")}>
            <Reveal delay={index * 0.06}>
              <TiltCard max={9}>
                <Link href={`/case-studies/${project.slug}`} className="slab block overflow-hidden bg-white">
                  <div className={cn("aspect-[4/5] border-b-2 border-ink p-2", toneSurface[project.tone])}>
                    <ProjectVisual project={project} />
                  </div>
                  <p className="px-4 py-3 font-display text-sm font-bold">{project.name}</p>
                </Link>
              </TiltCard>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mt-16 grid gap-10 border-t-2 border-ink pt-10 lg:grid-cols-[1fr_1.1fr] lg:items-start">
        <blockquote className="max-w-md font-display text-2xl font-semibold leading-snug sm:text-3xl">
          “{site.quote}”
        </blockquote>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
          {getStats().map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end gap-1">
              <dt className="text-sm leading-snug text-muted">{stat.label}</dt>
              <dd className="font-display text-5xl font-extrabold tracking-tight">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
