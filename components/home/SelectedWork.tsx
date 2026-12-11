"use client";

import { useRef, type CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ProjectVisual } from "@/components/iso/ProjectVisual";
import { Button } from "@/components/ui/Button";
import { ProjectLinks } from "@/components/ui/ProjectLinks";
import { Reveal } from "@/components/ui/Reveal";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Tags } from "@/components/ui/Tags";
import { projects, type Project } from "@/data/projects";
import { cn } from "@/lib/cn";
import { toneSurface } from "@/lib/tones";

interface StackCardProps {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduceMotion: boolean;
}

function StackCard({ project, index, total, progress, reduceMotion }: StackCardProps) {
  const behind = total - 1 - index;
  // Cards that get covered shrink and darken a little, which reads as depth.
  const scale = useTransform(progress, [index / total, 1], [1, reduceMotion ? 1 : 1 - behind * 0.035]);
  const shade = useTransform(progress, [(index + 0.5) / total, 1], [0, behind * 0.1]);

  return (
    <div
      className="stack-card top-[calc(5.5rem+var(--i)*0.75rem)] pb-10 lg:top-[calc(6rem+var(--i)*1.1rem)]"
      style={{ "--i": index } as CSSProperties}
    >
      <motion.article
        style={{ scale }}
        className="relative grid origin-top overflow-hidden rounded-[1.75rem] border-2 border-ink bg-white text-ink shadow-[0_-10px_30px_rgb(5_7_24/0.28)] lg:min-h-[27rem] lg:grid-cols-[1fr_1.1fr]"
      >
        <div
          className={cn(
            "relative h-40 border-b-2 border-ink sm:h-60 lg:order-2 lg:h-auto lg:border-b-0 lg:border-l-2",
            toneSurface[project.tone],
          )}
        >
          <div className="absolute inset-3 lg:inset-8">
            <ProjectVisual project={project} />
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 p-5 sm:p-9 lg:gap-6">
          <StatusBadge status={project.status} />
          <div>
            <h3 className="text-2xl font-bold leading-tight sm:text-4xl">{project.name}</h3>
            <p className="mt-2 max-w-md leading-relaxed text-muted sm:mt-4 sm:text-lg">{project.summary}</p>
          </div>
          <Tags items={project.tags} />
          <ProjectLinks project={project} />
        </div>

        <motion.span aria-hidden style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-ink" />
      </motion.article>
    </div>
  );
}

export function SelectedWork() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const featured = projects.slice(0, 5);

  return (
    <section className="bg-ink py-24 text-white">
      <div className="container-page">
        <Reveal>
          <h2 className="h-section">Selected work</h2>
          <p className="mt-4 max-w-xl text-lg text-white/80">
            Scroll through the stack. Every card opens a case study, and some have a demo you can try.
          </p>
        </Reveal>

        <div ref={ref} className="mt-12">
          {featured.map((project, index) => (
            <StackCard
              key={project.slug}
              project={project}
              index={index}
              total={featured.length}
              progress={scrollYProgress}
              reduceMotion={reduceMotion}
            />
          ))}
          {/* Holds the finished stack on screen for a moment. */}
          <div aria-hidden className="h-[18vh]" />
        </div>

        <div className="flex justify-center">
          <Button href="/projects" variant="light" arrow>
            See all projects
          </Button>
        </div>
      </div>
    </section>
  );
}
