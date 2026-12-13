import { CountUp } from "@/components/home/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import type { PublishedCaseStudy } from "@/data/case-studies";
import { CaseStudySection } from "./CaseStudySection";
import styles from "./case-study-sections.module.css";

/**
 * A callout number. A whole number above one counts up from zero as it scrolls in (the site's own
 * CountUp); a word, a year or a one stays as it is. The counter is hidden from screen readers, which
 * get the final value, so nobody hears a number in the middle of counting.
 */
function Value({ value }: { value: string }) {
  const count = /^\d{1,4}$/.test(value) && Number(value) > 1;
  if (!count) return <p className={styles.value}>{value}</p>;
  return (
    <p className={styles.value}>
      <span aria-hidden>
        <CountUp value={Number(value)} />
      </span>
      <span className="sr-only">{value}</span>
    </p>
  );
}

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
                {result.value && <Value value={result.value} />}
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
