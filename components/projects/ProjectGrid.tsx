"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ProjectVisual } from "@/components/iso/ProjectVisual";
import { ProjectLinks } from "@/components/ui/ProjectLinks";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Tags } from "@/components/ui/Tags";
import { TiltCard } from "@/components/ui/TiltCard";
import { projects, type ProjectStatus } from "@/data/projects";
import { cn } from "@/lib/cn";
import { toneSurface } from "@/lib/tones";

type Filter = ProjectStatus | "All";

export function ProjectGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const options: Filter[] = ["All", ...Array.from(new Set(projects.map((project) => project.status)))];
  const visible = filter === "All" ? projects : projects.filter((project) => project.status === filter);

  return (
    <div className="container-page py-16">
      <div role="group" aria-label="Filter projects by status" className="flex flex-wrap gap-2.5">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={filter === option}
            onClick={() => setFilter(option)}
            className={cn(
              "min-h-11 rounded-full border-2 border-ink px-5 text-sm font-semibold transition-colors",
              filter === option ? "bg-ink text-white" : "bg-white hover:bg-marigold",
            )}
          >
            {option}
          </button>
        ))}
      </div>

      <motion.ul layout className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <motion.li
              layout
              key={project.slug}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
            >
              <TiltCard max={5} className="h-full">
                <article className="slab flex h-full flex-col overflow-hidden bg-white">
                  <Link
                    href={`/case-studies/${project.slug}`}
                    tabIndex={-1}
                    aria-hidden="true"
                    className={cn("block aspect-[4/3] border-b-2 border-ink p-3", toneSurface[project.tone])}
                  >
                    <ProjectVisual project={project} />
                  </Link>
                  <div className="flex flex-1 flex-col items-start gap-4 p-6">
                    <StatusBadge status={project.status} />
                    <h2 className="text-2xl font-bold leading-tight">{project.name}</h2>
                    <p className="leading-relaxed text-muted">{project.summary}</p>
                    <div className="mt-auto space-y-4">
                      <Tags items={project.tags} />
                      <ProjectLinks project={project} />
                    </div>
                  </div>
                </article>
              </TiltCard>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
