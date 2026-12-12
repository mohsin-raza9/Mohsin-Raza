"use client";

import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { aboutJourney } from "@/data/about";
import { useReveal } from "@/lib/use-reveal";
import styles from "./about-journey.module.css";

/** Three stages under a line that draws itself across as the section comes into view. */
export function AboutJourney() {
  /* `data-in` lands on the track when it is on screen; the CSS draws the line from it */
  const track = useReveal<HTMLDivElement>(0.3);

  return (
    <section aria-label="Development journey" className={styles.section}>
      <div className="wrap">
        <SplitText text={aboutJourney.heading} faint={aboutJourney.faint} stacked className="text-h2 font-semibold" />

        <div ref={track} className={styles.track}>
          {/* the line and the three dots on it: drawn, so hidden from screen readers */}
          <div aria-hidden className={styles.rail}>
            <span className={styles.fill} />
            {aboutJourney.stages.map((stage, index) => (
              <span
                key={stage.number}
                className={styles.dot}
                style={{ "--accent": stage.accent, "--i": index } as React.CSSProperties}
              />
            ))}
          </div>

          <ol className={styles.steps}>
            {aboutJourney.stages.map((stage, index) => (
              <li key={stage.number} style={{ "--accent": stage.accent, "--i": index } as React.CSSProperties}>
                <Reveal index={index + 1}>
                  <article className={styles.step}>
                    <span aria-hidden className={styles.number}>
                      {stage.number}
                    </span>
                    <h3 className="mt-7 text-h3 font-semibold">{stage.title}</h3>
                    <p className="mt-3 max-w-[26rem] text-[1rem] leading-[1.6] text-mute">{stage.text}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
