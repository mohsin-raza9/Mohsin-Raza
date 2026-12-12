import { CountUp } from "@/components/home/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { workStats } from "@/data/work";
import styles from "./work-hero.module.css";

/**
 * The four numbers under the hero. Each one is counted from the project data (see
 * data/work.ts); where there is nothing to count yet it shows a dash, not a guess.
 */
export function WorkStats({ className }: { className?: string }) {
  return (
    <dl className={`${styles.statList} ${className ?? ""}`}>
      {workStats.map((stat, index) => (
        <Reveal key={stat.label} index={index} className={styles.stat}>
          <dt className={styles.statLabel}>{stat.value === 1 ? stat.singular : stat.label}</dt>
          <dd className={styles.statValue}>
            {stat.value === null ? (
              <>
                <span aria-hidden>&mdash;</span>
                <span className="sr-only">not recorded yet</span>
              </>
            ) : (
              <CountUp value={stat.value} />
            )}
          </dd>
        </Reveal>
      ))}
    </dl>
  );
}
