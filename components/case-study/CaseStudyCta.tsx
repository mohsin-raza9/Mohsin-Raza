import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Button } from "@/components/ui/Button";
import { CtaRings } from "@/components/work/CtaRings";
import styles from "@/components/work/work-cta.module.css";
import { caseStudyPageCta, type PublishedCaseStudy } from "@/data/case-studies";

/**
 * The closing panel of a case study: the same black panel as the end of the Work and Case studies
 * pages, built from the same pieces (CtaRings and its styles), with the project's name in grey at
 * the end of the question. The button is a plain link to /contact; there is no booking system.
 * The footer is the site's own, from the root layout, so it is not repeated here.
 */
export function CaseStudyCta({ study }: { study: PublishedCaseStudy }) {
  return (
    <section aria-label="Start a project" className={`${styles.section} mt-[clamp(3.5rem,7vw,6rem)]`}>
      <div className="wrap">
        <div className={styles.panel}>
          <div aria-hidden className={styles.light} />
          <CtaRings />

          <div className={styles.copy}>
            <SplitText text={caseStudyPageCta.heading} faint={`${study.project.name}?`} className={styles.title} />
          </div>

          <Reveal index={2} className={styles.aside}>
            <p className={styles.text}>{caseStudyPageCta.text}</p>
            <span className={styles.action}>
              <Button href={caseStudyPageCta.button.href} variant="light" arrow className={styles.button}>
                {caseStudyPageCta.button.label}
              </Button>
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
