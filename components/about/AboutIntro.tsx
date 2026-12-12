import Image from "next/image";
import { Artwork } from "@/components/art";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { aboutIntro, aboutIntroProjects } from "@/data/about";
import styles from "./about-intro.module.css";

/** Who I am: a large heading, three short paragraphs and three real projects. */
export function AboutIntro() {
  return (
    <section aria-label="Introduction" className={styles.section}>
      <div className="wrap">
        <div className={styles.top}>
          <SplitText text={aboutIntro.heading} faint={aboutIntro.faint} className="text-h2 font-semibold" />

          <ul className={styles.copy}>
            {aboutIntro.paragraphs.map((paragraph, index) => (
              <li key={paragraph.lead}>
                <Reveal index={index}>
                  <p>
                    <b>{paragraph.lead}</b> {paragraph.rest}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <ul aria-label="Projects" className={styles.projects}>
          {aboutIntroProjects.map((project, index) => (
            <li key={project.slug}>
              <Reveal index={index}>
                <figure className={styles.tile} data-art-hover>
                  <div className={styles.picture}>
                    <div className={styles.art}>
                      {project.image ? (
                        <Image src={project.image} alt="" fill sizes="(min-width: 761px) 380px, 100vw" className="object-cover" />
                      ) : (
                        <Artwork name={project.art} />
                      )}
                    </div>
                  </div>
                  <figcaption className={styles.caption}>
                    <span className={styles.name}>{project.name}</span>
                    <span className={styles.kind}>{project.category}</span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
