"use client";

import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { workCta } from "@/data/work";
import { useReveal } from "@/lib/use-reveal";
import styles from "./work-cta.module.css";

/** Ring diameters in rem, inside out. They share one centre, near the top right corner of the panel. */
const rings = [13, 21, 30];

/**
 * The last section of the Work page: a black panel with the question on the left and the way to
 * start on the right. The button is a plain link to /contact; there is no booking system here.
 */
export function WorkCta() {
  const ringsRef = useReveal<HTMLDivElement>(0);

  return (
    <section aria-label="Start a project" className={styles.section}>
      <div className="wrap">
        <div className={styles.panel}>
          <div aria-hidden className={styles.light} />

          <div ref={ringsRef} aria-hidden className={styles.rings}>
            {rings.map((size, index) => (
              <span
                key={size}
                data-reveal=""
                className={styles.ring}
                style={{ width: `${size}rem`, height: `${size}rem`, "--delay": `${index * 0.1}s` } as React.CSSProperties}
              />
            ))}
          </div>

          <div className={styles.copy}>
            <Reveal index={0}>
              <Eyebrow className={styles.tag}>{workCta.tag}</Eyebrow>
            </Reveal>
            <SplitText
              text={workCta.heading}
              faint={workCta.faint}
                      stacked
              className={styles.title}
            />
          </div>

          <Reveal index={2} className={styles.aside}>
            <p className={styles.text}>{workCta.text}</p>
            <span className={styles.action}>
              <Button href={workCta.button.href} variant="light" arrow className={styles.button}>
                {workCta.button.label}
              </Button>
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
