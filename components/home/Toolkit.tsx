import { Pop } from "@/components/motion/Pop";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { toolkit } from "@/data/toolkit";
import styles from "./toolkit.module.css";

/** Technology logos scattered around the heading; a tidy grid on small screens. */
export function Toolkit() {
  return (
    <section id="toolkit" aria-label="Technology toolkit" className={styles.section}>
      <div className="wrap">
        <div className={styles.canvas}>
          <header className={styles.head}>
            <Eyebrow>Toolkit</Eyebrow>
            <SplitText text="Built with tools" faint="you can trust." className="mt-5 max-w-[8em] text-h2 font-semibold" />
            <Reveal index={2}>
              <p className="mt-4 max-w-[24rem] text-lead text-mute">
                The languages, frameworks and services I build with, picked to fit each project.
              </p>
            </Reveal>
          </header>

          <ul aria-label="Technologies" className={styles.field}>
            {toolkit.map((tool, index) => (
              <li key={tool.name} className={styles.item} style={{ "--x": `${tool.x}%`, "--y": `${tool.y}rem` } as React.CSSProperties}>
                <Pop index={index}>
                  {/* each one floats at its own pace */}
                  <div className={styles.bob} style={{ animationDuration: `${5 + (index % 4) * 0.7}s`, animationDelay: `${-index * 0.9}s` }}>
                    <span className={styles.tile} style={{ "--tile": tool.tile, "--glyph": tool.glyph } as React.CSSProperties}>
                      <svg viewBox="0 0 24 24" aria-hidden="true" className={tool.full ? styles.full : styles.glyph}>
                        <path d={tool.path} />
                      </svg>
                    </span>
                    <span className={styles.name}>{tool.name}</span>
                  </div>
                </Pop>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
