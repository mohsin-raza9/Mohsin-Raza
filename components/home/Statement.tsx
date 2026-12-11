"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FloatTag } from "@/components/ui/FloatTag";
import { EASE, wordIn } from "@/lib/motion";
import { cn } from "@/lib/cn";
import { AutomationChip, SiteChip, StoreChip } from "./chips";
import styles from "./home.module.css";

interface Part {
  text: string;
  /** Picture set in front of the word. */
  chip?: { Art: () => React.ReactNode; turn: string };
  faint?: boolean;
}

const words = (text: string, faint = false): Part[] => text.split(" ").map((word) => ({ text: word, faint }));

const parts: Part[] = [
  ...words("Whether you need a"),
  { text: "website,", chip: { Art: SiteChip, turn: "-6deg" } },
  ...words("an"),
  { text: "online", chip: { Art: StoreChip, turn: "5deg" } },
  ...words("store or a"),
  { text: "digital", chip: { Art: AutomationChip, turn: "-3deg" } },
  ...words("solution,"),
  ...words("I design it, build it and help it grow.", true),
];

const chipIn = {
  hidden: { opacity: 0, scale: 0, rotate: -14 },
  shown: { opacity: 1, scale: 1, rotate: 0 },
};

/** One large sentence with small pictures set between the words. */
export function Statement() {
  return (
    <div className="wrap relative flex flex-col items-center py-section text-center">
      <div className="relative flex w-full flex-col items-center">
        <Eyebrow>What I do</Eyebrow>

        <motion.h2
          id="services-title"
          className="mt-[1.375rem] max-w-[14.4em] text-[clamp(1.875rem,4.2vw,3.5rem)] leading-[1.18]!"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.4 }}
        >
          {parts.map((part, index) => (
            <Fragment key={`${part.text}-${index}`}>
              {part.chip && (
                <>
                  <motion.span
                    aria-hidden
                    data-reveal
                    className={styles.chip}
                    style={{ "--turn": part.chip.turn } as React.CSSProperties}
                    variants={chipIn}
                    transition={{ type: "spring", stiffness: 140, damping: 12, delay: 0.15 + index * 0.05 }}
                  >
                    <span className={styles.chipFace}>
                      <part.chip.Art />
                    </span>
                  </motion.span>{" "}
                </>
              )}
              <motion.span
                data-reveal
                className={cn("inline-block", part.faint && "text-faint")}
                variants={wordIn}
                transition={{ duration: 0.9, delay: index * 0.05, ease: EASE }}
              >
                {part.text}
              </motion.span>{" "}
            </Fragment>
          ))}
        </motion.h2>

        <span aria-hidden className="absolute top-12 left-4 max-nav:hidden desk:left-14">
          <FloatTag color="var(--color-blue)" delay={0.3}>
            GameVerse
          </FloatTag>
        </span>
        <span aria-hidden className="absolute right-4 bottom-3 max-nav:hidden desk:right-12">
          <FloatTag color="var(--color-pink)" text="var(--color-ink)" delay={1.4} tail="62%">
            Telemetry
          </FloatTag>
        </span>
      </div>
    </div>
  );
}
