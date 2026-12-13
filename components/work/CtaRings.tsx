"use client";

import { useReveal } from "@/lib/use-reveal";
import styles from "./work-cta.module.css";

/** Ring diameters in rem, inside out. They share one centre, near the top right corner of the panel. */
const rings = [13, 21, 30];

/** The decorative circles of the call to action. They draw themselves as the panel scrolls into view. */
export function CtaRings() {
  const ref = useReveal<HTMLDivElement>(0);

  return (
    <div ref={ref} aria-hidden className={styles.rings}>
      {rings.map((size, index) => (
        <span
          key={size}
          data-reveal=""
          className={styles.ring}
          style={{ width: `${size}rem`, height: `${size}rem`, "--delay": `${index * 0.1}s` } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
