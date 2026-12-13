import { ArrowUpRight } from "lucide-react";
import { Rise } from "@/components/motion/Rise";
import { SplitText } from "@/components/motion/SplitText";
import { Button } from "@/components/ui/Button";
import type { PublishedCaseStudy } from "@/data/case-studies";
import { caseStudyBadges, caseStudyButtons, caseStudyHeading } from "@/lib/case-studies/detail";
import { Breadcrumb } from "./Breadcrumb";
import { CaseStudyPicture, pictureColor } from "./CaseStudyPicture";
import styles from "./case-study-hero.module.css";

/**
 * Top of a case study page: the breadcrumb, a row of small badges, the large heading, the
 * "From ... to ..." line with its black pill, the picture and, only when they exist, the buttons.
 *
 * Everything but the heading's word reveal is drawn on the server. The entrances are the site's
 * own load animation (data-reveal="load") with a growing delay, so the badges come in one after
 * another, then the heading, then the line, then the picture opens out from its centre.
 */
export function CaseStudyHero({ study }: { study: PublishedCaseStudy }) {
  const { project, detail } = study;
  const heading = caseStudyHeading(study);
  const badges = caseStudyBadges(study);
  const buttons = caseStudyButtons(study);

  return (
    <section aria-label="Case study overview" className={styles.hero}>
      <div className={`wrap ${styles.inner}`}>
        <Rise>
          <Breadcrumb name={project.name} />
        </Rise>

        <ul className={styles.badges} aria-label="About this project">
          {badges.map((badge, index) => (
            <li key={badge} data-reveal="load" className={styles.badge} style={{ "--delay": `${0.08 + index * 0.07}s` } as React.CSSProperties}>
              {badge}
            </li>
          ))}
        </ul>

        <SplitText as="h1" text={heading.text} faint={heading.faint} className={styles.title} delay={0.1} />

        <Rise delay={0.45}>
          <p className={styles.fromTo}>
            <span className={styles.from}>From {detail.fromTo.from}</span>
            <span aria-hidden className={styles.arrow}>
              →
            </span>
            <span className="sr-only">to</span>
            <span className={styles.to}>{detail.fromTo.to}</span>
          </p>
        </Rise>

        <div className={styles.frame} style={{ "--bg": pictureColor(project) } as React.CSSProperties}>
          <div className={project.image ? styles.shot : styles.art}>
            <CaseStudyPicture project={project} alt={detail.pictureAlt} sizes="(min-width: 1280px) 1240px, 100vw" priority />
          </div>
        </div>

        {buttons.length > 0 && (
          <Rise delay={0.2} className={styles.actions}>
            {buttons.map((button) => (
              <Button key={button.kind} href={button.href} variant={button.kind === "live" ? "primary" : "line"}>
                {button.label}
                <ArrowUpRight aria-hidden className="size-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </Button>
            ))}
          </Rise>
        )}
      </div>
    </section>
  );
}
