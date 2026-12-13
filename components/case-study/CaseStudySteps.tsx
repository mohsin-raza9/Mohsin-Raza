import { Reveal } from "@/components/motion/Reveal";
import type { PublishedCaseStudy } from "@/data/case-studies";
import { CaseStudySection } from "./CaseStudySection";
import { StepsProgress } from "./StepsProgress";
import styles from "./case-study-sections.module.css";

/**
 * "What I did": a numbered list of any length. Each row fades up a moment after the one above it, and a
 * thin line beside the list fills in as the reader scrolls down it (see StepsProgress).
 */
export function CaseStudySteps({ study }: { study: PublishedCaseStudy }) {
  const { steps, stepsTitle } = study.detail;
  if (steps.length === 0) return null;

  return (
    <CaseStudySection id="what-i-did" label={stepsTitle ?? "What I did"}>
      <StepsProgress>
        <ol role="list" className={styles.steps}>
          {steps.map((step, index) => (
            <li key={step.title} className={styles.step}>
              <Reveal index={index} className={styles.stepInner}>
                <span aria-hidden className={styles.number}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepText}>{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </StepsProgress>
    </CaseStudySection>
  );
}
