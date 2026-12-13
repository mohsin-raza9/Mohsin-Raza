import { Artwork, artwork } from "@/components/art";
import { Rise } from "@/components/motion/Rise";
import { SplitText } from "@/components/motion/SplitText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { work, workHero, workStack } from "@/data/work";
import styles from "./work-hero.module.css";
import { WorkHeroFrame } from "./WorkHeroFrame";
import { WorkStats } from "./WorkStats";

/**
 * Opening of the Work page: the heading, one line about it, the project stack and the numbers.
 * The text and the drawings are made here on the server; WorkHeroFrame only adds the movement.
 */
export function WorkHero() {
  const stack = workStack.map((project) => ({
    slug: project.slug,
    name: project.name,
    frame: artwork[project.art].frame,
    art: <Artwork name={project.art} />,
  }));

  return (
    <WorkHeroFrame
      label={
        <Rise className={styles.label}>
          <Eyebrow>{workHero.label}</Eyebrow>
        </Rise>
      }
      copy={
        <div className={styles.copy}>
          <SplitText as="h1" text={workHero.heading} faint={workHero.faint} stacked className={styles.title} />
          <Rise delay={0.3}>
            <p className={styles.text}>{workHero.text}</p>
          </Rise>
        </div>
      }
      stats={<WorkStats className={styles.stats} />}
      stack={stack}
      total={work.length}
    />
  );
}
