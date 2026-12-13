import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { publishedCaseStudies, type PublishedCaseStudy } from "@/data/case-studies";
import { caseStudyNeighbours, type CaseStudyNeighbour } from "@/lib/case-studies/detail";
import { CaseStudyPicture } from "./CaseStudyPicture";
import styles from "./case-study-neighbours.module.css";

function Card({ side, neighbour }: { side: "previous" | "next"; neighbour: CaseStudyNeighbour }) {
  const { study, published } = neighbour;
  const Arrow = side === "previous" ? ArrowLeft : ArrowRight;

  const inside = (
    <>
      <span className={styles.thumb} data-art-hover>
        <span className={styles.picture}>
          <CaseStudyPicture project={study.project} alt="" sizes="96px" />
        </span>
      </span>
      <span className={styles.copy}>
        <span className={styles.direction}>
          {side === "previous" && <Arrow aria-hidden className={styles.arrow} />}
          {side === "previous" ? "Previous project" : "Next project"}
          {side === "next" && <Arrow aria-hidden className={styles.arrow} />}
        </span>
        <span className={styles.name}>{study.project.name}</span>
        <span className={styles.summary}>{study.project.summary}</span>
        {!published && <span className={styles.soon}>Case study coming soon</span>}
      </span>
    </>
  );

  /* a project whose page is not written yet is shown but is not a link, so nothing leads to a missing page */
  return published ? (
    <Link href={`/case-studies/${study.slug}`} className={`${styles.card} ${styles[side]}`}>
      {inside}
    </Link>
  ) : (
    <div className={`${styles.card} ${styles[side]} ${styles.idle}`}>{inside}</div>
  );
}

/**
 * Previous and next project, side by side: the previous one on the left, the next one on the
 * right. Each shows the project's picture, name and one line about it and links to its page.
 * They are picked from the case studies that have a page, in the order of the cards on
 * /case-studies, so a project that is still to come is skipped and no card leads nowhere. The ends
 * of the list wrap round (see caseStudyNeighbours), and a list with a single page has no section.
 */
export function CaseStudyNeighbours({ study }: { study: PublishedCaseStudy }) {
  const { previous, next } = caseStudyNeighbours(study, publishedCaseStudies);
  if (!previous && !next) return null;

  return (
    <section aria-label="More case studies" className={styles.section}>
      <div className="wrap">
        <nav aria-label="Previous and next case study" className={styles.grid}>
          {previous && (
            <Reveal index={0} className={styles.slot}>
              <Card side="previous" neighbour={previous} />
            </Reveal>
          )}
          {next && (
            <Reveal index={1} className={`${styles.slot} ${previous ? "" : styles.alone}`}>
              <Card side="next" neighbour={next} />
            </Reveal>
          )}
        </nav>
      </div>
    </section>
  );
}
