"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { aboutProcess } from "@/data/about";
import { useReveal } from "@/lib/use-reveal";
import styles from "./about-process.module.css";

/** How a project runs, in three stages (Week 1, Weeks 2-4, Days 31-60) under a line that draws itself across as the section comes into view. */
export function AboutProcess() {
  /* `data-in` lands on the track when it is on screen; the CSS draws the line from it */
  const track = useReveal<HTMLDivElement>(0.3);

  return (
    <section aria-label="Development process" className={styles.section}>
      <div className="wrap">
        <SplitText text={aboutProcess.heading} faint={aboutProcess.faint} stacked className="text-h2 font-semibold" />

        <div ref={track} className={styles.track}>
          {/* the line: drawn, so hidden from screen readers */}
          <div aria-hidden className={styles.rail}>
            <span className={styles.fill} />
          </div>

          <ol className={styles.steps}>
            {aboutProcess.stages.map((stage, index) => (
              <li key={stage.number} style={{ "--i": index } as React.CSSProperties}>
                <Reveal index={index + 1}>
                  <article className={styles.step}>
                    <p aria-hidden className={styles.head}>
                      <span className={styles.unit}>{stage.unit}</span>
                      <span className={styles.number}>{stage.number}</span>
                    </p>
                    <h3 className="mt-6 text-h3 font-semibold">
                      <span className="sr-only">
                        {stage.unit} {stage.number}:{" "}
                      </span>
                      {stage.title}
                    </h3>
                    <p className="mt-3 max-w-[26rem] text-[1rem] leading-[1.6] text-mute">{stage.text}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal index={4} className={styles.closing}>
          <p>
            {aboutProcess.closing.text}{" "}
            <Link href={aboutProcess.closing.link.href} className={styles.cta}>
              {aboutProcess.closing.link.label}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
