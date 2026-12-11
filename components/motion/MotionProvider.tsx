"use client";

import { MotionConfig } from "framer-motion";

/** Turns off Framer Motion movement for people who ask for reduced motion. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
