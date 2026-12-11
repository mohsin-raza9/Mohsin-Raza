import { Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { nextSteps } from "@/data/contact";
import styles from "./next-steps.module.css";

/** Three plain steps after the form is sent, and a reassurance for people with only a rough idea. */
export function NextSteps() {
  return (
    <aside aria-label="What happens next" className="flex flex-col gap-5 desk:sticky desk:top-28">
      <Reveal index={1}>
        <div className={styles.steps}>
          <h2 className="text-h3 font-semibold">What happens next</h2>
          <ol className="mt-6">
            {nextSteps.map((step, index) => (
              <li key={step.title} className="flex gap-4 border-t border-line py-5 first:border-t-0 first:pt-0 last:pb-0">
                <span aria-hidden className={styles.number}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[1.0625rem] leading-snug font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-1 text-[0.9375rem] leading-6 text-mute">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>

      <Reveal index={2}>
        <div className={styles.dark}>
          <span aria-hidden className={styles.ring} />
          <span aria-hidden className={styles.spark}>
            <Sparkles className="size-[1.125rem]" strokeWidth={1.75} />
          </span>
          <h3 className="mt-6 text-h3 font-semibold">Not sure where to start?</h3>
          <p className="mt-3 max-w-[26rem] text-[0.9375rem] leading-6 text-white/70">
            That’s completely fine. Share whatever you have in mind, even if it’s just an early idea.
          </p>
        </div>
      </Reveal>
    </aside>
  );
}
