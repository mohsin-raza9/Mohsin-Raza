import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Artwork } from "@/components/art";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { aboutProjects, projectKindColor } from "@/data/about";
import { cn } from "@/lib/cn";
import { TransportArt } from "./TransportArt";
import styles from "./about-projects.module.css";

const statusDot = { Live: "bg-green", Completed: "bg-green", "In progress": "bg-yellow" } as const;

/** Real projects, one row each: the picture on one side, the facts on the other, flipping from row to row. */
export function AboutProjects() {
  return (
    <section aria-label="Featured projects" className={styles.section}>
      <div className="wrap">
        <SplitText text={aboutProjects.heading} faint={aboutProjects.faint} stacked className="text-h2 font-semibold" />

        <ol className={styles.list}>
          {aboutProjects.items.map((project) => (
            <li key={project.slug} className={styles.row}>
              <Reveal className={styles.media}>
                <figure className={styles.figure} data-art-hover>
                  <div className={styles.picture}>
                    <div className={styles.art}>
                      {project.screenshot ? (
                        <Image
                          src={project.screenshot.src}
                          alt={project.screenshot.alt}
                          fill
                          sizes="(min-width: 1001px) 600px, 100vw"
                          className="object-cover object-top"
                        />
                      ) : project.art === "transport" ? (
                        <TransportArt />
                      ) : (
                        <Artwork name={project.art} />
                      )}
                    </div>
                  </div>
                  {project.screenshot && <figcaption className={styles.caption}>{project.screenshot.caption}</figcaption>}
                </figure>
              </Reveal>

              <Reveal index={1} className={styles.text}>
                <article>
                  <p className={styles.meta}>
                    <span className={styles.kind}>
                      <span aria-hidden className="size-[7px] rounded-full" style={{ background: projectKindColor[project.kind] }} />
                      {project.kind}
                    </span>
                    <span className={styles.status}>
                      <span aria-hidden className={cn("size-[7px] rounded-full", statusDot[project.status])} />
                      {project.status}
                    </span>
                  </p>

                  <h3 className={styles.name}>{project.name}</h3>
                  <p className={styles.summary}>{project.summary}</p>
                  {project.aside && <p className={styles.aside}>{project.aside}</p>}

                  <dl className={styles.facts}>
                    <div>
                      <dt>Features</dt>
                      <dd>
                        <ul className={styles.bullets}>
                          {project.features.map((feature) => (
                            <li key={feature}>{feature}</li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                    <div>
                      <dt>Stack</dt>
                      <dd>
                        <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <li key={tag} className="rounded-chip border border-line bg-panel px-2.5 py-[0.3125rem] text-xs font-medium">
                              {tag}
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                    {project.mine.length > 0 && (
                      <div>
                        <dt>Contribution</dt>
                        <dd>
                          <ul className={styles.bullets}>
                            {project.mine.map((line) => (
                              <li key={line}>{line}</li>
                            ))}
                          </ul>
                        </dd>
                      </div>
                    )}
                    {project.team && (
                      <div>
                        <dt>Team</dt>
                        <dd>{project.team}</dd>
                      </div>
                    )}
                    {project.links.length > 0 && (
                      <div>
                        <dt>Links</dt>
                        <dd>
                          <ul className={styles.links}>
                            {project.links.map((link) => (
                              <li key={link.href}>
                                <a href={link.href} target="_blank" rel="noreferrer">
                                  {link.label}
                                  <span className="sr-only">
                                    {" "}
                                    for {project.name} (opens in a new tab)
                                  </span>
                                  <ArrowUpRight aria-hidden className="size-4" />
                                </a>
                              </li>
                            ))}
                          </ul>
                        </dd>
                      </div>
                    )}
                  </dl>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
