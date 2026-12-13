import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Button } from "@/components/ui/Button";
import { CtaRings } from "@/components/work/CtaRings";
import styles from "@/components/work/work-cta.module.css";
import { caseStudiesCta } from "@/data/case-studies";

/**
 * The last section of the Case studies page: the same black panel as the end of the Work page, so
 * the two pages close the same way. A soft green and purple glow, three thin rings cut off by the
 * top right corner, the question on the left and the way to start on the right. It reuses the Work
 * panel's pieces (CtaRings and its styles) instead of copying them.
 *
 * The button is a plain link to /contact; there is no booking system here. Only the rings need
 * the browser (CtaRings); the rest is drawn on the server. The footer is the site's own, from the
 * root layout, so it is not repeated here.
 */
export function CaseStudiesCta() {
  return (
    <section aria-label="Start a project" className={styles.section}>
      <div className="wrap">
        <div className={styles.panel}>
          <div aria-hidden className={styles.light} />
          <CtaRings />

          <div className={styles.copy}>
            <SplitText text={caseStudiesCta.heading} faint={caseStudiesCta.faint} className={styles.title} />
          </div>

          <Reveal index={2} className={styles.aside}>
            <p className={styles.text}>{caseStudiesCta.text}</p>
            <span className={styles.action}>
              <Button href={caseStudiesCta.button.href} variant="light" arrow className={styles.button}>
                {caseStudiesCta.button.label}
              </Button>
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
