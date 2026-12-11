"use client";

import { Fragment } from "react";
import { cn } from "@/lib/cn";
import { useReveal } from "@/lib/use-reveal";

interface SplitTextProps {
  text: string;
  /** Second half of a two-tone heading, set in light grey. */
  faint?: string;
  /** Colour of the second half. Defaults to the light grey used on white; pass a lighter one for dark panels. */
  faintClassName?: string;
  /** Put the second half on its own line. */
  stacked?: boolean;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
}

/** Heading whose words sharpen into place one after another. */
export function SplitText({ text, faint, faintClassName = "text-faint", stacked, as: Tag = "h2", className, delay = 0 }: SplitTextProps) {
  const ref = useReveal<HTMLHeadingElement>(0.4);
  const solid = text.split(" ");
  const words = [...solid, ...(faint ? faint.split(" ") : [])];

  return (
    <Tag ref={ref} data-words="" className={className}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span
            data-reveal="word"
            className={cn("inline-block", index >= solid.length && faintClassName)}
            style={{ "--delay": `${delay + index * 0.04}s` } as React.CSSProperties}
          >
            {word}
          </span>
          {stacked && faint && index === solid.length - 1 ? <br /> : index < words.length - 1 && " "}
        </Fragment>
      ))}
    </Tag>
  );
}
