"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { EASE, wordIn } from "@/lib/motion";
import { cn } from "@/lib/cn";

interface SplitTextProps {
  text: string;
  /** Second half of a two-tone heading, set in light grey. */
  faint?: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
}

/** Heading whose words sharpen into place one after another. */
export function SplitText({ text, faint, as = "h2", className, delay = 0 }: SplitTextProps) {
  const Tag = motion[as];
  const solid = text.split(" ");
  const words = [...solid, ...(faint ? faint.split(" ") : [])];

  return (
    <Tag className={className} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.4 }}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <motion.span
            data-reveal
            className={cn("inline-block", index >= solid.length && "text-faint")}
            variants={wordIn}
            transition={{ duration: 0.9, delay: delay + index * 0.05, ease: EASE }}
          >
            {word}
          </motion.span>
          {index < words.length - 1 && " "}
        </Fragment>
      ))}
    </Tag>
  );
}
