import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { TransportArt } from "@/components/about/TransportArt";
import { Artwork } from "@/components/art";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import { projectActions, type ProjectAction } from "@/lib/work/actions";
import type { WorkProject, WorkStatus } from "@/data/work";
import { GithubIcon } from "./GithubIcon";
import styles from "./work-card.module.css";

/** The dot beside each status, from the site's accents. A finished project is not necessarily online, so the words matter more than the colour. */
const STATUS: Record<WorkStatus, { label: string; dot: string }> = {
  Live: { label: "Live", dot: "bg-green" },
  Completed: { label: "Completed", dot: "bg-green" },
  "In progress": { label: "In progress", dot: "bg-yellow" },
  Concept: { label: "Concept", dot: "bg-pink" },
};

function Thumbnail({ project }: { project: WorkProject }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`${project.name} screenshot`}
        fill
        sizes="(min-width: 1001px) 380px, (min-width: 561px) 50vw, 100vw"
        className="object-cover object-top"
      />
    );
  }
  if (project.picture === "transport") return <TransportArt />;
  return <Artwork name={project.art} />;
}

function ActionLink({ action, project }: { action: ProjectAction; project: WorkProject }) {
  const content = (
    <>
      {action.kind === "github" && <GithubIcon className="size-4" />}
      {action.label}
      {action.kind === "live" && <ArrowUpRight aria-hidden className={cn(styles.arrow, "size-4")} />}
      {action.kind === "caseStudy" && <ArrowRight aria-hidden className={cn(styles.arrowRight, "size-4")} />}
      <span className="sr-only">
        {" "}
        for {project.name}
        {action.external && " (opens in a new tab)"}
      </span>
    </>
  );

  return action.external ? (
    <a href={action.href} target="_blank" rel="noopener noreferrer" className={styles.link}>
      {content}
    </a>
  ) : (
    <Link href={action.href} className={styles.link}>
      {content}
    </Link>
  );
}

interface ProjectCardProps {
  project: WorkProject;
  /** Position in the list; the cards of one row rise one after another. */
  index: number;
}

/**
 * One project, laid out like the reference: a large picture, then the kind of project and its
 * status, the name, a short description, the technologies, and a footer with the links that exist.
 */
export function ProjectCard({ project, index }: ProjectCardProps) {
  const status = STATUS[project.status];
  const actions = projectActions(project);
  /* "Team project · Pakistan · 2026": only what is written on the project */
  const facts = [project.note, project.country, project.year].filter(Boolean).join(" · ");

  return (
    <li className={styles.item}>
      <Reveal index={index % 3} className={styles.slot}>
        <article className={styles.card} data-art-hover>
          <div className={styles.media}>
            <div className={styles.picture}>
              <Thumbnail project={project} />
            </div>
          </div>

          <div className={styles.body}>
            <p className={styles.meta}>
              <span className="truncate">{project.type}</span>
              <span className="flex shrink-0 items-center gap-1.5">
                <span aria-hidden className={cn("size-[7px] rounded-full", status.dot)} />
                {status.label}
              </span>
            </p>
            <h3 className={styles.name}>{project.name}</h3>
            <p className={styles.summary}>{project.summary}</p>
            <ul aria-label="Technologies" className={styles.tags}>
              {project.technologies.map((technology) => (
                <li key={technology} className={styles.tag}>
                  {technology}
                </li>
              ))}
            </ul>

            {(facts || actions.length > 0) && (
              <div className={styles.foot}>
                {facts && <p className={styles.facts}>{facts}</p>}
                {actions.length > 0 && (
                  <ul className={styles.actions}>
                    {actions.map((action) => (
                      <li key={action.kind}>
                        <ActionLink action={action} project={project} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </article>
      </Reveal>
    </li>
  );
}
