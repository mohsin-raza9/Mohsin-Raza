import { SplitText } from "@/components/motion/SplitText";
import type { PublishedCaseStudy } from "@/data/case-studies";
import { Unveil } from "./Unveil";
import styles from "./case-study-lesson.module.css";

/**
 * "The lesson": a full-width black band with one large statement in white (the second half in
 * grey). The band opens from its middle as it scrolls in, then the words come into focus one
 * after another. It is the one dark moment of the page, so there are no rings or glow here (those
 * belong to the closing panel). Without a written lesson the band is not drawn at all.
 */
export function CaseStudyLesson({ study }: { study: PublishedCaseStudy }) {
  const lesson = study.detail.lesson;
  if (!lesson) return null;

  return (
    <section aria-labelledby="the-lesson" className={styles.lesson}>
      {/* the observer watches the outer box, which is never clipped; the band inside is the part that opens */}
      <Unveil className={styles.unveil}>
        <div className={styles.band}>
          <div className="wrap">
            <div className={styles.row}>
              <h2 id="the-lesson" className={styles.label}>
                The lesson
              </h2>
              <SplitText as="p" text={lesson.text} faint={lesson.faint} faintClassName="text-on-dark-mute" className={styles.statement} />
            </div>
          </div>
        </div>
      </Unveil>
    </section>
  );
}
