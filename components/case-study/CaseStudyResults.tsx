import { Reveal } from "@/components/motion/Reveal";
import type { PublishedCaseStudy } from "@/data/case-studies";
import { CaseStudySection } from "./CaseStudySection";
import styles from "./case-study-sections.module.css";

/**
 * "The result", in whichever shape the data has. Items with a `value` (a verified number or a short
 * word) are shown as large callouts side by side; items without one are plain rows with a bold
 * label and a sentence. One item or several both work, and a page with no results shows nothing.
 */
export function CaseStudyResults({ study }: { study: PublishedCaseStudy }) {
  const results = study.detail.results ?? [];
  if (results.length === 0) return null;
  const callouts = results.some((result) => result.value);

  return (
    <CaseStudySection id="the-result" label="The result">
      {callouts ? (
        <ul role="list" className={styles.callouts}>
          {results.map((result, index) => (
            <li key={result.label}>
              <Reveal index={index}>
                {result.value && <p className={styles.value}>{result.value}</p>}
                <h3 className={styles.resultLabel}>{result.label}</h3>
                {result.text && <p className={styles.resultText}>{result.text}</p>}
              </Reveal>
            </li>
          ))}
        </ul>
      ) : (
        <ul role="list" className={styles.points}>
          {results.map((result, index) => (
            <li key={result.label} className={styles.point}>
              <Reveal index={index}>
                <h3 className={styles.resultLabel}>{result.label}</h3>
                {result.text && <p className={styles.resultText}>{result.text}</p>}
              </Reveal>
            </li>
          ))}
        </ul>
      )}
    </CaseStudySection>
  );
}
