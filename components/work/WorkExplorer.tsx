"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import { ALL_FILTER } from "@/lib/work/filters";
import cardStyles from "./work-card.module.css";
import styles from "./work-filters.module.css";

export interface ExplorerFilter {
  id: string;
  label: string;
  /** The projects this filter shows, in order. */
  slugs: string[];
}

interface WorkExplorerProps {
  /** "All" first, then every filter that has a project (see WorkProjects). */
  filters: ExplorerFilter[];
  /** Every project card, drawn on the server, by slug: the browser only picks which ones to show. */
  cards: Record<string, React.ReactNode>;
  /** How many projects there are in all. */
  total: number;
}

/**
 * The filter pills and the projects under them. Choosing a pill swaps the list without a page
 * load: the old list fades out, the new cards rise in one after another, and the section
 * eases to its new height so the footer glides instead of jumping.
 */
export function WorkExplorer({ filters, cards, total }: WorkExplorerProps) {
  const [choice, setChoice] = useState(ALL_FILTER);
  /* a filter that is no longer offered falls back to "All" */
  const current = filters.find((filter) => filter.id === choice) ?? filters[0];
  const active = current.id;
  const shown = current.slugs;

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
            <div
              role="group"
              aria-label="Filter projects by category"
              className={styles.pills}
              onFocus={(event) => {
                /* on the smallest phones the row scrolls sideways: bring a pill reached by keyboard or tap fully into view */
                const row = event.currentTarget;
                if (row.scrollWidth > row.clientWidth) event.target.scrollIntoView({ block: "nearest", inline: "nearest" });
              }}
            >
              {filters.map((filter) => (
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
              <span className="sr-only"> of {total} projects</span>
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
                {shown.map((slug, index) => (
                  <li key={slug} className={cardStyles.item}>
                    {/* the cards of one row rise one after another */}
                    <Reveal index={index % 3} className={cardStyles.slot}>
                      {cards[slug]}
                    </Reveal>
                  </li>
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
