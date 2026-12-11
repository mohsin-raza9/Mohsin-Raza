"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { cn } from "@/lib/cn";
import styles from "./hero.module.css";

interface Tag {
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
  { label: "Websites", place: "top-[9%] left-[6%] tablet:top-[7%] tablet:left-[14%]", color: "var(--color-blue)", delay: 1.1, depth: 30 },
  { label: "AI tools", place: "top-[7%] right-[7%] tablet:top-[3%] tablet:right-[15%]", color: "var(--color-purple)", delay: 1.25, depth: 20, tail: "62%" },
  { label: "Web apps", place: "bottom-[5%] left-[4%] tablet:bottom-[16%] tablet:left-[3%]", color: "var(--color-yellow)", text: "var(--color-ink)", delay: 1.4, depth: 42 },
  { label: "Dashboards", place: "right-[4%] bottom-[22%] max-tablet:hidden", color: "var(--color-pink)", text: "var(--color-ink)", delay: 1.55, depth: 36, tail: "62%" },
];

function FloatingTag({ tag, x, y }: { tag: Tag; x: MotionValue<number>; y: MotionValue<number> }) {
  const shiftX = useTransform(x, (value) => value * tag.depth);
  const shiftY = useTransform(y, (value) => value * tag.depth * 0.7);

  return (
    <motion.li className={cn("absolute z-30", tag.place)} style={{ x: shiftX, y: shiftY }}>
      <span
        className={styles.tag}
        style={{ "--tag": tag.color, "--ink-on-tag": tag.text, "--delay": `${tag.delay}s`, "--tail": tag.tail } as React.CSSProperties}
      >
        {tag.label}
      </span>
    </motion.li>
  );
}

/** Service labels drifting around the cards. `x` and `y` run from -0.5 to 0.5 with the mouse. */
export function FloatingTags({ x, y }: { x: MotionValue<number>; y: MotionValue<number> }) {
  return (
    <ul aria-label="Services" className="pointer-events-none absolute inset-0">
      {tags.map((tag) => (
        <FloatingTag key={tag.label} tag={tag} x={x} y={y} />
      ))}
    </ul>
  );
}
