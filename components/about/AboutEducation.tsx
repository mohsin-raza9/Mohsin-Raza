import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { aboutEducation } from "@/data/about";
import styles from "./about-education.module.css";

/** The degree on the left, the certificates in a ruled list on the right. */
export function AboutEducation() {
  const { degree, certificates } = aboutEducation;

  return (
    <section aria-label="Education and certificates" className={styles.section}>
      <div className="wrap">
        <SplitText text={aboutEducation.heading} faint={aboutEducation.faint} className={`${styles.title} text-h2 font-semibold`} />

        <div className={styles.grid}>
          <Reveal className={styles.degree}>
            <p className={styles.when}>{degree.when}</p>
            <h3>{degree.title}</h3>
            <p className={styles.school}>{degree.school}</p>
          </Reveal>

          <Reveal index={1}>
            <ul aria-label="Certificates" className={styles.list}>
              {certificates.map((certificate) => (
                <li key={certificate.name}>
                  {certificate.name}
                  <span>{certificate.issuer}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal>
          <p className={styles.next}>
            {aboutEducation.next.text}{" "}
            <Link href={aboutEducation.next.link.href} className={styles.cta}>
              {aboutEducation.next.link.label}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
