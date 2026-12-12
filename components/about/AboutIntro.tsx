import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Artwork } from "@/components/art";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { aboutIntro, aboutIntroProjects } from "@/data/about";
import styles from "./about-intro.module.css";

/** What I solve: a large heading, three client problems with their answers, and three real projects. */
export function AboutIntro() {
  return (
    <section aria-label="Introduction" className={styles.section}>
      <div className="wrap">
        <div className={styles.top}>
          <SplitText
            text={aboutIntro.heading}
            faint={aboutIntro.faint}
            stacked
            className={`${styles.heading} text-h2 font-semibold`}
          />

          <ul className={styles.copy}>
            {aboutIntro.points.map((point, index) => (
              <li key={point.lead}>
                <Reveal index={index}>
                  <p>
                    <b>{point.lead}</b> {point.rest}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <ul aria-label="Projects" className={styles.projects}>
          {aboutIntroProjects.map((project, index) => {
            const external = project.link.href.startsWith("http");
            return (
              <li key={project.slug}>
                <Reveal index={index} className="h-full">
                  <article className={styles.tile} data-art-hover>
                    <div className={styles.picture}>
                      <div className={styles.art}>
                        {project.image ? (
                          <Image src={project.image} alt="" fill sizes="(min-width: 761px) 380px, 100vw" className="object-cover" />
                        ) : (
                          <Artwork name={project.art} />
                        )}
                      </div>
                    </div>

                    <div className={styles.caption}>
                      <h3 className={styles.name}>{project.name}</h3>
                      <ul aria-label="Technologies" className={styles.stack}>
                        {project.tags.map((tag) => (
                          <li key={tag} className="rounded-chip border border-line bg-panel px-2.5 py-[0.3125rem] text-xs font-medium">
                            {tag}
                          </li>
                        ))}
                      </ul>
                      {/* this link stretches over the whole card */}
                      <Link
                        href={project.link.href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noreferrer" : undefined}
                        className={styles.view}
                      >
                        View
                        <span className="sr-only">
                          {" "}
                          {project.name}
                          {external && " (opens in a new tab)"}
                        </span>
                        <ArrowUpRight aria-hidden className="size-4" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
