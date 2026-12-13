import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { workCta } from "@/data/work";
import { CtaRings } from "./CtaRings";
import styles from "./work-cta.module.css";

/**
 * The last section of the Work page: a black panel with the question on the left and the way to
 * start on the right. The button is a plain link to /contact; there is no booking system here.
 * Only the rings need the browser (CtaRings); the rest is drawn on the server.
 */
export function WorkCta() {
  return (
    <section aria-label="Start a project" className={styles.section}>
      <div className="wrap">
        <div className={styles.panel}>
          <div aria-hidden className={styles.light} />
          <CtaRings />

          <div className={styles.copy}>
            <Reveal index={0}>
              <Eyebrow className={styles.tag}>{workCta.tag}</Eyebrow>
            </Reveal>
            <SplitText text={workCta.heading} faint={workCta.faint} stacked className={styles.title} />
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
