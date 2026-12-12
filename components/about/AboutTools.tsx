import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { aboutTools } from "@/data/about";
import { toolIcons } from "@/data/tool-icons";
import styles from "./about-tools.module.css";

/** Six groups of tools, two per row: a heading, four big logos and the names as small chips. */
export function AboutTools() {
  return (
    <section aria-label="The tools behind the work" className={styles.section}>
      <div className="wrap">
        <div className={styles.head}>
          <SplitText text={aboutTools.heading} faint={aboutTools.faint} className="text-h2 font-semibold" />
          <Reveal index={2}>
            <p className={styles.note}>{aboutTools.note}</p>
          </Reveal>
        </div>

        <ul className={styles.groups}>
          {aboutTools.groups.map((group, index) => (
            <li key={group.title}>
              <Reveal index={index % 2} className={styles.group}>
                <h3>{group.title}</h3>
                {/* the logos only decorate: every tool that matters is named in the chips */}
                <div aria-hidden className={styles.logos}>
                  {group.icons.map((name, position) => (
                    <svg key={`${name}-${position}`} viewBox="0 0 24 24" focusable="false">
                      <path d={toolIcons[name].path} />
                    </svg>
                  ))}
                </div>
                <ul aria-label={`${group.title} tools`} className={styles.pills}>
                  {group.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          <p className={styles.next}>
            {aboutTools.next.text}{" "}
            <Link href={aboutTools.next.link.href} className={styles.cta}>
              {aboutTools.next.link.label}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
