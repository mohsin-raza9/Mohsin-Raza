import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TransportArt } from "@/components/about/TransportArt";
import { Artwork } from "@/components/art";
import { CASE_STUDY_KIND_LABEL, hasPage, type CaseStudy } from "@/data/case-studies";
import styles from "./case-studies-list.module.css";

function Picture({ study }: { study: CaseStudy }) {
  const { project } = study;
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`${project.name} screenshot`}
        fill
        sizes="(min-width: 1001px) 384px, (min-width: 561px) 50vw, 100vw"
        className="object-cover object-top"
      />
    );
  }
  if (project.picture === "transport") return <TransportArt />;
  return <Artwork name={project.art} />;
}

/**
 * One case study, laid out like the reference: a large rounded picture, one line about the kind of
 * project and where it stands, the story as a heading, the problem and what was built, a thin rule,
 * one highlight, and a quiet note that the full write-up is still to come.
 *
 * A project with a page ends in a "Read case study" link to /case-studies/<slug>; the link covers the
 * whole card, so the picture and the heading open it too. A project whose page is not written yet
 * keeps the quiet "coming soon" note and is not a link, so nothing leads to a missing page.
 *
 * This is a server component. The list around it (CaseStudiesExplorer) puts each card in its row
 * and animates it, so the drawings and the text are sent as HTML and never as JavaScript.
 */
export function CaseStudyCard({ study }: { study: CaseStudy }) {
  const { project, kind } = study;
  /* "Web app · Team project · In progress": only what is written on the project */
  const facts = [project.type, kind ? CASE_STUDY_KIND_LABEL[kind] : undefined, project.status].filter(Boolean).join(" · ");

  return (
    <article className={styles.card} data-art-hover>
      <div className={styles.media}>
        <div className={styles.picture}>
          <Picture study={study} />
        </div>
      </div>

      <div className={styles.body}>
        <p className={styles.meta}>{facts}</p>
        <h3 className={styles.title}>{study.title}</h3>
        <p className={styles.text}>
          {study.problem} {study.solution}
        </p>

        <div className={styles.highlight}>
          <p className={styles.value}>{study.highlight.value}</p>
          <p className={styles.label}>{study.highlight.label}</p>
        </div>

        {hasPage(study) ? (
          <Link href={`/case-studies/${study.slug}`} className={styles.read}>
            Read case study
            <span className="sr-only">: {project.name}</span>
            <ArrowRight aria-hidden className={styles.arrow} />
          </Link>
        ) : (
          <p className={styles.soon}>
            <span aria-hidden className={styles.soonDot} />
            Case study coming soon
          </p>
        )}
      </div>
    </article>
  );
}
