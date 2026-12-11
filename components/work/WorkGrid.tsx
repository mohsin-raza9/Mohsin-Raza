"use client";

import { useRef } from "react";
import { useReducedMotion, useScroll, useSpring } from "framer-motion";
import { showcase } from "@/data/showcase";
import { useMedia } from "@/lib/use-media";
import { WorkCard, type Start } from "./WorkCard";
import styles from "./work.module.css";

/** Starting places that heap the six cards into a loose stack near the top. */
const starts: Start[] = [
  { x: 56, y: 12, rotate: -9, layer: 1 },
  { x: -6, y: 28, rotate: -4, layer: 3 },
  { x: -62, y: 9, rotate: 8, layer: 2 },
  { x: 80, y: -90, rotate: 5, layer: 4 },
  { x: 6, y: -62, rotate: 7, layer: 6 },
  { x: -82, y: -96, rotate: -7, layer: 5 },
];

const WIDE = "(min-width: 56.3125rem)";

/** The cards start as a stack and lay themselves out as the section scrolls in. */
export function WorkGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const wide = useMedia(WIDE);
  const reduced = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.22"] });
  const assembly = useSpring(scrollYProgress, { stiffness: 200, damping: 34, mass: 0.35 });

  return (
    <div ref={ref} className={styles.grid}>
      {showcase.map((card, index) => (
        <WorkCard
          key={card.slug}
          card={card}
          order={index}
          start={starts[index % starts.length]}
          assembly={assembly}
          assemble={wide && !reduced}
        />
      ))}
    </div>
  );
}
