import { Reveal } from "@/components/motion/Reveal";
import type { PublishedCaseStudy } from "@/data/case-studies";
import { CaseStudySection } from "./CaseStudySection";
import styles from "./case-study-sections.module.css";

/**
 * "The problem", set large like a pull quote. Without a real client quote it is a plain statement:
 * no quotation marks and no name, so it never looks like somebody said it. With `problem.quote`
 * it becomes a quotation with the person's name under it.
 */
export function CaseStudyProblem({ study }: { study: PublishedCaseStudy }) {
  const problem = study.detail.problem;
  const text = problem?.text ?? study.story.problem;

  return (
    <CaseStudySection id="the-problem" label="The problem">
      <Reveal index={1}>
        {problem?.quote ? (
          <figure className={styles.figure}>
            <blockquote className={styles.problem}>“{text}”</blockquote>
            <figcaption className={styles.by}>{problem.quote.by}</figcaption>
          </figure>
        ) : (
          <p className={styles.problem}>{text}</p>
        )}
      </Reveal>
    </CaseStudySection>
  );
}
