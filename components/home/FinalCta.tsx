"use client";

import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";
import { useReveal } from "@/lib/use-reveal";
import styles from "./final-cta.module.css";

/** Ring diameters in rem, inside out. */
const rings = [27, 43, 60, 78];

/** The last word of the home page: one dark panel, one button. */
export function FinalCta() {
  const ringsRef = useReveal<HTMLDivElement>(0);

  /* the soft spotlight follows a mouse; touch screens simply do not get it */
  const follow = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
  };

  return (
    <section id="start" aria-label="Start a project" className={styles.section}>
      <div className="wrap">
        <div className={styles.panel} onPointerMove={follow}>
          <div aria-hidden className={styles.light} />
          <div aria-hidden className={styles.spot} />

          <div ref={ringsRef} aria-hidden className={styles.rings}>
            {rings.map((size, index) => (
              <span
                key={size}
                data-reveal=""
                className={styles.ring}
                style={{ width: `${size}rem`, height: `${size}rem`, "--delay": `${index * 0.08}s` } as React.CSSProperties}
              />
            ))}
            <span className={styles.orbit} style={{ width: `${rings[0]}rem`, height: `${rings[0]}rem` }} />
            <span className={styles.orbitSlow} style={{ width: `${rings[1]}rem`, height: `${rings[1]}rem` }} />
          </div>

          <SplitText
            text="Let’s build something great."
            className="mx-auto max-w-[8.6em] text-[clamp(3rem,min(8.6vw,15vh),7rem)] leading-[0.96] font-semibold tracking-[-0.05em]"
          />
          <Reveal index={1} className="flex flex-col items-center">
            <p className="mt-7 max-w-[31rem] text-lead text-white/70">
              Have an idea or a project in mind? Let’s turn it into something meaningful.
            </p>
            <span className={styles.action}>
              <Button href={site.bookingUrl || "/contact"} variant="light" arrow className={styles.button}>
                Start a Project
              </Button>
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
