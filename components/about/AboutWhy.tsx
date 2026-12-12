import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { aboutWhy } from "@/data/about";
import styles from "./about-why.module.css";

/** Four reasons to hire me: a number, a short title and one sentence, split by fine rules. */
export function AboutWhy() {
  return (
    <section aria-label="Why business owners work with me" className={styles.section}>
      <div className="wrap">
        <SplitText text={aboutWhy.heading} faint={aboutWhy.faint} className={`${styles.title} text-h2 font-semibold`} />

        <ol className={styles.list}>
          {aboutWhy.reasons.map((reason, index) => (
            <li key={reason.title}>
              <Reveal index={index} className={styles.row}>
                <span aria-hidden className={styles.number}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal index={4}>
          <p className={styles.next}>
            {aboutWhy.next.text}{" "}
            <Link href={aboutWhy.next.link.href} className={styles.cta}>
              {aboutWhy.next.link.label}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
