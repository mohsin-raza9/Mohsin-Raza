import type { Transition, Variants } from "framer-motion";

/** Shared easing for entrances. */
export const EASE = [0.22, 1, 0.36, 1] as const;

/** Shared spring for things that slide or settle. */
export const SPRING: Transition = { type: "spring", stiffness: 260, damping: 22 };

/** One word of a heading arriving. */
export const wordIn: Variants = {
  hidden: { opacity: 0, y: "0.5em", filter: "blur(10px)" },
  shown: { opacity: 1, y: 0, filter: "blur(0px)" },
};
