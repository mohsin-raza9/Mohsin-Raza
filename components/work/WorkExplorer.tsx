"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import { ALL_FILTER, applyFilter } from "@/lib/work/filters";
import { work, workFilterRules, workFilters, type WorkProject } from "@/data/work";
import styles from "./work-filters.module.css";

const statusDot = { Live: "bg-green", Completed: "bg-green", "In progress": "bg-yellow" } as const;

/** One project in the list. The full project card is built in the next step. */
function ProjectTile({ project, index }: { project: WorkProject; index: number }) {
  return (
    <li className={styles.item}>
      <Reveal index={index} className={styles.tile}>
        <article className="flex h-full flex-col">
          <p className="flex items-center justify-between gap-3 text-[0.8125rem] text-mute">
            <span className="truncate">
              {project.type}
              {project.note && <span> / {project.note}</span>}
            </span>
            <span className="flex shrink-0 items-center gap-1.5">
              <span aria-hidden className={cn("size-[7px] rounded-full", statusDot[project.status])} />
              {project.status}
            </span>
          </p>
          <h3 className="mt-2 text-h3 font-semibold">{project.name}</h3>
          <p className="mt-1.5 text-[0.9375rem] leading-6 text-mute">{project.summary}</p>
          <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-1.5 pt-4">
            {project.technologies.map((technology) => (
              <li key={technology} className="rounded-chip border border-line bg-white px-2.5 py-[0.3125rem] text-xs font-medium">
                {technology}
              </li>
            ))}
          </ul>
        </article>
      </Reveal>
    </li>
  );
}

/**
 * The filter pills and the projects under them. Choosing a pill swaps the list without a page
 * load: the old list fades out, the new tiles rise in one after another, and the section
 * eases to its new height so the footer glides instead of jumping.
 */
export function WorkExplorer() {
  const [choice, setChoice] = useState(ALL_FILTER);
  /* a filter that is no longer offered falls back to "All" */
  const active = workFilters.some((filter) => filter.id === choice) ? choice : ALL_FILTER;
  const shown = useMemo(() => applyFilter(work, workFilterRules, active), [active]);

  const measure = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>();
  useEffect(() => {
    const node = measure.current;
    if (!node) return;
    const observer = new ResizeObserver(() => {
      const next = node.offsetHeight;
      if (next > 0) setHeight(next);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-label="Projects">
      {/* keeps the heading levels in order: the page title is the h1, each project is an h3 */}
      <h2 className="sr-only">Filter and browse projects</h2>
      <div className={styles.bar}>
        <div className={cn("wrap", styles.barInner)}>
          <Reveal>
            <div role="group" aria-label="Filter projects by category" className={styles.pills}>
              {workFilters.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={filter.id === active}
                  onClick={() => setChoice(filter.id)}
                  className={styles.pill}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal index={1} className={styles.count}>
            {/* read out politely when the number changes */}
            <p role="status">
              <span>{shown.length}</span> shown
              <span className="sr-only"> of {work.length} projects</span>
            </p>
          </Reveal>
        </div>
      </div>

      <div className={cn("wrap", styles.results)}>
        <div className={styles.viewport} style={height === undefined ? undefined : { height }}>
          <div ref={measure}>
            <AnimatePresence mode="wait" initial={false}>
              <m.ul
                key={active}
                className={styles.grid}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.16, ease: "easeIn" }}
              >
                {shown.map((project, index) => (
                  <ProjectTile key={project.slug} project={project} index={index} />
                ))}
              </m.ul>
            </AnimatePresence>
            {shown.length === 0 && <p className={styles.empty}>No projects in this category yet.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
