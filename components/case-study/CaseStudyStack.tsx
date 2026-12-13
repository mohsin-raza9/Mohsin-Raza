import { Reveal } from "@/components/motion/Reveal";
import type { PublishedCaseStudy } from "@/data/case-studies";
import { CaseStudySection } from "./CaseStudySection";
import styles from "./case-study-sections.module.css";

/** The technologies, as small rounded pills. They default to the project's own list. */
export function CaseStudyStack({ study }: { study: PublishedCaseStudy }) {
  const stack = study.detail.stack ?? study.project.technologies;
  if (stack.length === 0) return null;

  return (
    <CaseStudySection id="the-stack" label="Stack">
      <ul role="list" className={styles.pills}>
        {stack.map((technology, index) => (
          <li key={technology}>
            <Reveal index={index}>
              <span className={styles.pill}>{technology}</span>
            </Reveal>
          </li>
        ))}
      </ul>
    </CaseStudySection>
  );
}
