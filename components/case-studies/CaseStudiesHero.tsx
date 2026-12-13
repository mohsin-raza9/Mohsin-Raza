import { Rise } from "@/components/motion/Rise";
import { SplitText } from "@/components/motion/SplitText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { caseStudiesHero } from "@/data/case-studies";
import styles from "./case-studies-hero.module.css";

/**
 * Opening of the Case studies page: a small label, the two-tone heading (black, then grey) and
 * one short paragraph on a plain white background. It is drawn on the server; only the heading's
 * word-by-word entrance (SplitText) needs the browser, and that runs as CSS from the first paint.
 */
export function CaseStudiesHero() {
  return (
    <section aria-label="Case studies" className={styles.hero}>
      <div className={`wrap ${styles.inner}`}>
        <Rise>
          <Eyebrow>{caseStudiesHero.label}</Eyebrow>
        </Rise>

        <SplitText as="h1" text={caseStudiesHero.heading} faint={caseStudiesHero.faint} stacked className={styles.title} />

        <Rise delay={0.3}>
          <p className={styles.text}>{caseStudiesHero.text}</p>
        </Rise>
      </div>
    </section>
  );
}
