"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import { ALL_FILTER } from "@/lib/work/filters";
import styles from "./case-studies-list.module.css";

export interface ExplorerFilter {
  id: string;
  label: string;
  /** How many case studies this filter shows. */
  count: number;
  /** The case studies this filter shows, in order. */
  slugs: string[];
}

interface CaseStudiesExplorerProps {
  /** "All" first, then every filter that has a case study (see CaseStudiesProjects). */
  filters: ExplorerFilter[];
  /** Every case-study card, drawn on the server, by slug: the browser only picks which ones to show. */
  cards: Record<string, React.ReactNode>;
  /** How many case studies there are in all. */
  total: number;
}

/**
 * The filter pills and the cards under them. Choosing a pill swaps the list without a page load:
 * the old list fades out, the new cards rise in one after another, and the section eases to its
 * new height so the footer glides instead of jumping.
 */
export function CaseStudiesExplorer({ filters, cards, total }: CaseStudiesExplorerProps) {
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

  const noun = total === 1 ? "case study" : "case studies";

  return (
    <section aria-label="Case studies list">
      {/* keeps the heading levels in order: the page title is the h1, each case study is an h3 */}
      <h2 className="sr-only">Filter and browse case studies</h2>
      <div className={cn("wrap", styles.barInner)}>
        <Reveal className={styles.pillsWrap}>
          <div
            role="group"
            aria-label="Filter case studies by category"
            className={styles.pills}
            onFocus={(event) => {
              /* if the row ever scrolls sideways, bring a pill reached by keyboard or tap fully into view */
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
                <span className={styles.pillCount}>{filter.count}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal index={1} className={styles.count}>
          {/* read out politely when the number changes */}
          <p role="status">
            <span>{shown.length}</span>
            {shown.length === total ? "" : ` of ${total}`} {noun}
          </p>
        </Reveal>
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
                  <li key={slug} className={styles.item}>
                    {/* the cards of one row rise one after another */}
                    <Reveal index={index % 3} className={styles.slot}>
                      {cards[slug]}
                    </Reveal>
                  </li>
                ))}
              </m.ul>
            </AnimatePresence>
            {shown.length === 0 && <p className={styles.empty}>No case studies in this category yet.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
