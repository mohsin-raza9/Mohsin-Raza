"use client";

import { useRef } from "react";
import { m, useReducedMotion, useScroll, useSpring } from "framer-motion";
import styles from "./case-study-sections.module.css";

/**
 * Wraps the numbered steps with a thin vertical line on their left. The dark part of the line grows
 * as the list scrolls through the screen, so it shows how far down "what I did" the reader is.
 * Only the line needs the browser; the steps inside are drawn on the server like the rest of the
 * page. With reduced motion the line is simply drawn in full, and without scripting it is the
 * plain grey track.
 */
export function StepsProgress({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  // a light spring takes the jitter out of a mouse wheel without making the line lag behind
  const grown = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });

  return (
    <div ref={ref} className={styles.progress}>
      <span aria-hidden className={styles.track}>
        <m.span className={styles.fill} style={{ scaleY: still ? 1 : grown }} />
      </span>
      {children}
    </div>
  );
}
