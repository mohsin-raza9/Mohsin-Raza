"use client";

import { useRef, useSyncExternalStore } from "react";
import { useReducedMotion, useScroll, useSpring } from "framer-motion";
import { columns } from "@/data/showcase";
import { WorkCard, type Start } from "./WorkCard";
import styles from "./work.module.css";

/** Starting places that heap the six cards into a loose stack near the top. */
const starts: Start[][] = [
  [
    { x: 56, y: 12, rotate: -9, layer: 1 },
    { x: 80, y: -92, rotate: 5, layer: 4 },
  ],
  [
    { x: -6, y: 28, rotate: -4, layer: 3 },
    { x: 6, y: -50, rotate: 7, layer: 6 },
  ],
  [
    { x: -62, y: 9, rotate: 8, layer: 2 },
    { x: -82, y: -108, rotate: -7, layer: 5 },
  ],
];

const WIDE = "(min-width: 56.3125rem)";
function subscribe(notify: () => void) {
  const query = window.matchMedia(WIDE);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

/** The cards start as a stack and lay themselves out as the section scrolls in. */
export function WorkGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const wide = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(WIDE).matches,
    () => false,
  );
  const reduced = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.22"] });
  const assembly = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <div ref={ref} className={styles.grid}>
      {columns.map((column, c) => (
        <div key={column[0].slug} className={styles.column}>
          {column.map((card, row) => (
            <WorkCard
              key={card.slug}
              card={card}
              /* tall and wide alternate, so the columns stagger and still end level */
              shape={(c + row) % 2 === 0 ? "tall" : "wide"}
              order={row * columns.length + c}
              start={starts[c][row]}
              assembly={assembly}
              assemble={wide && !reduced}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
