"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { faqs } from "@/data/contact";
import styles from "./faq.module.css";

/** Questions people ask before getting in touch. All answers start closed; one opens at a time. */
export function Faq() {
  const uid = useId();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section aria-label="Frequently asked questions" className="py-section">
      <noscript>
        <style>{"[data-faq-panel]{grid-template-rows:1fr!important;visibility:visible!important}"}</style>
      </noscript>
      <div className="wrap grid gap-10 desk:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] desk:gap-16">
        <div className="desk:sticky desk:top-28 desk:self-start">
          <Reveal>
            <Eyebrow>Questions</Eyebrow>
          </Reveal>
          <SplitText text="Before you" faint="ask." className="mt-5 text-h2 font-semibold" />
          <Reveal index={1}>
            <p className="mt-5 max-w-[24rem] text-lead text-mute">
              Quick answers before you get in touch. Still unsure? Send your question through the form above.
            </p>
          </Reveal>
        </div>

        <ul className="flex flex-col gap-3">
          {faqs.map((faq, index) => {
            const isOpen = open === index;
            const button = `${uid}-q${index}`;
            const panel = `${uid}-a${index}`;
            return (
              <li key={faq.question}>
                <Reveal index={index}>
                  <div className={styles.item} data-open={isOpen ? "" : undefined}>
                    <h3>
                      <button
                        type="button"
                        id={button}
                        aria-expanded={isOpen}
                        aria-controls={panel}
                        onClick={() => setOpen(isOpen ? null : index)}
                        className="flex w-full items-center justify-between gap-4 rounded-card p-5 text-left text-[1.0625rem] leading-snug font-semibold tracking-tight tablet:p-6"
                      >
                        {faq.question}
                        <span aria-hidden className={styles.toggle}>
                          <Plus className="size-4" strokeWidth={2} />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panel}
                      role="region"
                      aria-labelledby={button}
                      data-faq-panel=""
                      data-open={isOpen ? "" : undefined}
                      className={styles.panel}
                    >
                      <div className={styles.inner}>
                        <p className="-mt-1 px-5 pb-5 text-[0.9375rem] leading-7 text-mute tablet:px-6 tablet:pb-6">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
