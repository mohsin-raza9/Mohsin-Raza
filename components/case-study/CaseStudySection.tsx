import { Reveal } from "@/components/motion/Reveal";
import styles from "./case-study-sections.module.css";

/**
 * One block of the page: a thin rule across the top, a small label on the left and the content on
 * the right (stacked on a phone). The label fades up as it scrolls in; the content brings its own
 * entrance. Used by the problem, the steps, the result and the stack, so they line up.
 */
export function CaseStudySection({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className={styles.section}>
      <div className="wrap">
        <div className={styles.row}>
          <Reveal>
            <h2 id={id} className={styles.label}>
              {label}
            </h2>
          </Reveal>
          <div className={styles.content}>{children}</div>
        </div>
      </div>
    </section>
  );
}
