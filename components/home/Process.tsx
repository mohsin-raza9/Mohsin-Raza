import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { steps } from "@/data/process";
import styles from "./process.module.css";

/** Five steps from first call to support, one card each. */
export function Process() {
  return (
    <section id="process" aria-label="Work process" className={styles.section}>
      <div className="wrap">
        <header className="mb-12 grid items-end gap-5 desk:grid-cols-[1fr_24rem] desk:gap-12 min-[80rem]:grid-cols-[max-content_minmax(0,1fr)]">
          <div>
            <Eyebrow>How we work</Eyebrow>
            <SplitText text="A clear process," faint="no surprises." className="mt-5 text-h2 font-semibold" />
          </div>
          <p className="max-w-[30rem] text-lead text-mute desk:pb-2">
            You always know what is being built, where it stands and what comes next.
          </p>
        </header>

        <ol className={styles.steps}>
          {steps.map((step, index) => (
            <li key={step.title}>
              <Reveal index={index} className="h-full">
                <article className={styles.card} style={{ "--accent": step.accent } as React.CSSProperties}>
                  <div className="flex items-start justify-between">
                    <span aria-hidden className={styles.number}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <step.icon aria-hidden strokeWidth={1.5} className={styles.icon} />
                  </div>
                  <h3 className="mt-12 text-[1.375rem] leading-tight font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-6 text-mute">{step.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
