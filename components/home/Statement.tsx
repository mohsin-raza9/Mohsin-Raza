"use client";

import { Fragment } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FloatTag } from "@/components/ui/FloatTag";
import { cn } from "@/lib/cn";
import { useReveal } from "@/lib/use-reveal";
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

/** One large sentence with small pictures set between the words. */
export function Statement() {
  const heading = useReveal<HTMLHeadingElement>(0.4);

  return (
    <div className="wrap relative flex flex-col items-center py-section text-center">
      <div className="relative flex w-full flex-col items-center">
        <Eyebrow>What I do</Eyebrow>

        <h2
          ref={heading}
          id="services-title"
          data-words=""
          className="mt-[1.375rem] max-w-[14.4em] text-[clamp(1.875rem,4.2vw,3.5rem)] leading-[1.18]!"
        >
          {parts.map((part, index) => (
            <Fragment key={`${part.text}-${index}`}>
              {part.chip && (
                <>
                  <span
                    aria-hidden
                    data-reveal="chip"
                    className={styles.chip}
                    style={{ "--turn": part.chip.turn, "--delay": `${0.1 + index * 0.035}s` } as React.CSSProperties}
                  >
                    <span className={styles.chipFace}>
                      <part.chip.Art />
                    </span>
                  </span>{" "}
                </>
              )}
              <span
                data-reveal="word"
                className={cn("inline-block", part.faint && "text-faint")}
                style={{ "--delay": `${index * 0.035}s` } as React.CSSProperties}
              >
                {part.text}
              </span>{" "}
            </Fragment>
          ))}
        </h2>

        <span aria-hidden className="absolute top-12 left-4 max-nav:hidden desk:left-14">
          <FloatTag color="var(--color-blue)" delay={0.2}>
            GameVerse
          </FloatTag>
        </span>
        <span aria-hidden className="absolute right-4 bottom-3 max-nav:hidden desk:right-12">
          <FloatTag color="var(--color-orange)" delay={0.9} tail="62%">
            Telemetry
          </FloatTag>
        </span>
      </div>
    </div>
  );
}
