"use client";

import { Fragment } from "react";
import { cn } from "@/lib/cn";
import { useReveal } from "@/lib/use-reveal";

interface SplitTextProps {
  text: string;
  /** Second half of a two-tone heading, set in light grey. */
  faint?: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
}

/** Heading whose words sharpen into place one after another. */
export function SplitText({ text, faint, as: Tag = "h2", className, delay = 0 }: SplitTextProps) {
  const ref = useReveal<HTMLHeadingElement>(0.4);
  const solid = text.split(" ");
  const words = [...solid, ...(faint ? faint.split(" ") : [])];

  return (
    <Tag ref={ref} data-words="" className={className}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span
            data-reveal="word"
            className={cn("inline-block", index >= solid.length && "text-faint")}
            style={{ "--delay": `${delay + index * 0.04}s` } as React.CSSProperties}
          >
            {word}
          </span>
          {index < words.length - 1 && " "}
        </Fragment>
      ))}
    </Tag>
  );
}
