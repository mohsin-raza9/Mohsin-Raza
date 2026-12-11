"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";

/**
 * Components use `m.*` rather than `motion.*`, so only the animation features
 * the site needs are shipped (`strict` fails loudly if one slips through).
 * Also turns off movement for people who ask for reduced motion.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
