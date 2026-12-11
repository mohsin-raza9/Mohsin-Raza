"use client";

import { m, useTransform, type MotionValue } from "framer-motion";
import { FloatTag } from "@/components/ui/FloatTag";
import { cn } from "@/lib/cn";

export interface Tag {
  label: string;
  /** Position inside the fan area. */
  place: string;
  color: string;
  text?: string;
  delay: number;
  /** How far the label follows the mouse; larger looks closer. */
  depth: number;
  tail?: string;
}

const tags: Tag[] = [
  { label: "Websites", place: "top-[9%] left-[6%] tablet:top-[7%] tablet:left-[14%]", color: "var(--color-green)", delay: 0.75, depth: 30 },
  { label: "AI tools", place: "top-[7%] right-[7%] tablet:top-[3%] tablet:right-[15%]", color: "var(--color-yellow)", text: "var(--color-ink)", delay: 0.85, depth: 20, tail: "62%" },
  { label: "Web apps", place: "bottom-[5%] left-[4%] tablet:bottom-[16%] tablet:left-[3%]", color: "var(--color-orange)", delay: 0.95, depth: 42 },
  { label: "Dashboards", place: "right-[4%] bottom-[22%] max-tablet:hidden", color: "var(--color-blue)", delay: 1.05, depth: 36, tail: "62%" },
];

function FloatingTag({ tag, x, y }: { tag: Tag; x: MotionValue<number>; y: MotionValue<number> }) {
  const shiftX = useTransform(x, (value) => value * tag.depth);
  const shiftY = useTransform(y, (value) => value * tag.depth * 0.7);

  return (
    <m.li className={cn("absolute z-30", tag.place)} style={{ x: shiftX, y: shiftY }}>
      <FloatTag color={tag.color} text={tag.text} delay={tag.delay} tail={tag.tail}>
        {tag.label}
      </FloatTag>
    </m.li>
  );
}

interface FloatingTagsProps {
  x: MotionValue<number>;
  y: MotionValue<number>;
  /** Other pages bring their own labels; the home page uses the list above. */
  items?: Tag[];
  /** Name for the list, or leave empty to hide it from screen readers (the labels only decorate). */
  label?: string | null;
  className?: string;
}

/** Service labels drifting around the cards. `x` and `y` run from -0.5 to 0.5 with the mouse. */
export function FloatingTags({ x, y, items = tags, label = "Services", className }: FloatingTagsProps) {
  return (
    <ul
      aria-label={label ?? undefined}
      aria-hidden={label === null ? true : undefined}
      className={cn("pointer-events-none absolute inset-0", className)}
    >
      {items.map((tag) => (
        <FloatingTag key={tag.label} tag={tag} x={x} y={y} />
      ))}
    </ul>
  );
}
